// The contributors of Lychee (LycheeOrg/Lychee, and LycheeOrg/Lychee-v3 before it), fetched from GitHub at build time (the site is fully
// static) and cached like the figures of repoStats.ts.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const CACHE_FILE = join(process.cwd(), '.cache/contributors.json');
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
// One deadline for every page of the list: a stalled GitHub must not hang the build.
const FETCH_TIMEOUT_MS = 10_000;
// Anonymous requests are limited to 60 an hour: a list is 100 a page, and stops here.
const MAX_PAGES = 5;

export const REPOSITORIES = ['LycheeOrg/Lychee', 'LycheeOrg/Lychee-v3'];

export interface Contributor {
  login: string;
  id: number;
  // Commits on the default branches, all repositories together.
  contributions: number;
}

interface Cache {
  timestamp: number;
  contributors: Contributor[];
}

function readCache(fresh: boolean): Contributor[] | null {
  try {
    const cache: Cache = JSON.parse(readFileSync(CACHE_FILE, 'utf-8'));
    if (!fresh || Date.now() - cache.timestamp < CACHE_TTL_MS) return cache.contributors;
  } catch {
    // no cache yet, or unreadable
  }
  return null;
}

async function fetchRepository(repository: string, signal: AbortSignal): Promise<Contributor[]> {
  const contributors: Contributor[] = [];
  let url: string | null = `https://api.github.com/repos/${repository}/contributors?per_page=100`;

  for (let page = 0; url && page < MAX_PAGES; page++) {
    const res: Response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal });
    if (!res.ok) throw new Error(`GitHub contributors request failed for ${repository}: ${res.status}`);
    const people: { login: string; id: number; type: string; contributions: number }[] = await res.json();
    for (const { login, id, type, contributions } of people) {
      // Dependabot, Copilot and the like.
      if (type === 'User') contributors.push({ login, id, contributions });
    }

    const link = res.headers.get('link');
    const next = link?.split(',').find((part) => part.includes('rel="next"'));
    url = next ? next.split(';')[0].trim().slice(1, -1) : null;
  }

  return contributors;
}

async function fetchContributors(signal: AbortSignal): Promise<Contributor[]> {
  const lists = await Promise.all(REPOSITORIES.map((repository) => fetchRepository(repository, signal)));
  // Someone who worked on both is counted once, with the commits of both.
  const people = new Map<number, Contributor>();
  for (const { login, id, contributions } of lists.flat()) {
    const known = people.get(id);
    if (known) known.contributions += contributions;
    else people.set(id, { login, id, contributions });
  }
  return [...people.values()].sort((a, b) => b.contributions - a.contributions);
}

/**
 * The people with a commit in Lychee, most commits first, without the bots.
 * Empty when GitHub cannot be reached and nothing was cached: the page then does without.
 */
export async function getContributors(): Promise<Contributor[]> {
  const cached = readCache(true);
  if (cached) return cached;

  try {
    const contributors = await fetchContributors(AbortSignal.timeout(FETCH_TIMEOUT_MS));
    try {
      mkdirSync(dirname(CACHE_FILE), { recursive: true });
      writeFileSync(CACHE_FILE, JSON.stringify({ timestamp: Date.now(), contributors } satisfies Cache));
    } catch {
      // best-effort; a failed cache write shouldn't break the build
    }
    return contributors;
  } catch {
    // An old list is better than none.
    return readCache(false) ?? [];
  }
}
