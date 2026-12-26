// Makes the tuning knobs of Lychee's bundled `lychee_facial_recognition`
// service settable from the wizard. Upstream's docker-compose.yaml ships
// most of them as fixed values (`VISION_FACE_MAX_FACES_PER_PHOTO: 10`) and
// reads one from a differently named variable
// (`VISION_FACE_WORKERS: "${AI_VISION_WORKERS:-1}"`), so a `VISION_FACE_*=`
// line in .env would never reach the service. parametriseFaceTuning rewrites
// each of them as `KEY: "${KEY:-default}"`, whatever shape it came in.
//
// The default kept in that fallback is the template's own value, not one
// hard-coded here: an answer left untouched gives the service exactly what
// upstream ships, and the wizard's fields start from those same values (see
// faceTuningDefaults and wizard.astro).

import type { WizardAnswers } from './answers';

export interface FaceTuningKnob {
  // Env var read by the facial-recognition service.
  key: string;
  // Wizard answer (and form field id) holding the user's value.
  answer: keyof WizardAnswers & string;
  // Default of the service itself (Lychee-Facial-Recognition's app/config.py),
  // used only when the template has no usable value for the key.
  fallback: string;
}

export const FACE_TUNING: FaceTuningKnob[] = [
  { key: 'VISION_FACE_MAX_FACES_PER_PHOTO', answer: 'aiVisionMaxFacesPerPhoto', fallback: '10' },
  { key: 'VISION_FACE_MIN_FACE_SIZE_PIXELS', answer: 'aiVisionMinFaceSizePixels', fallback: '0' },
  { key: 'VISION_FACE_BLUR_THRESHOLD', answer: 'aiVisionBlurThreshold', fallback: '0.5' },
  { key: 'VISION_FACE_CLUSTER_EPS', answer: 'aiVisionClusterEps', fallback: '0.3' },
  { key: 'VISION_FACE_QUEUE_MAX_SIZE', answer: 'aiVisionQueueMaxSize', fallback: '0' },
  { key: 'VISION_FACE_THREAD_POOL_SIZE', answer: 'aiVisionThreadPoolSize', fallback: '1' },
  { key: 'VISION_FACE_WORKERS', answer: 'aiVisionWorkers', fallback: '1' },
];

const SERVICE_ANCHOR = /^ {2}lychee_facial_recognition:\s*$/;

// serviceRange returns the [start, end) line range of the service block: from
// the line after its anchor to the next service or top-level key.
function serviceRange(lines: string[]): [number, number] | null {
  const anchor = lines.findIndex((l) => SERVICE_ANCHOR.test(l));
  if (anchor === -1) return null;
  let end = lines.length;
  for (let i = anchor + 1; i < lines.length; i++) {
    if (/^ {0,2}[A-Za-z_][\w.-]*:/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return [anchor + 1, end];
}

function lineRegex(key: string): RegExp {
  return new RegExp(`^(\\s+)${key}:\\s*(.*?)\\s*$`);
}

// templateDefault reads the value a line gives the service when nothing
// overrides it: a plain or quoted scalar (`10`, `"0.6"`), or the fallback of
// a `${VAR:-default}` reference. Null when the line gives none (`${VAR}`,
// `${VAR:-}` or an empty value).
function templateDefault(raw: string): string | null {
  let value = raw.trim();
  const quoted = /^(["'])(.*)\1(\s+#.*)?$/.exec(value);
  value = quoted ? quoted[2] : value.replace(/\s+#.*$/, '');
  const reference = /^\$\{[A-Za-z_][A-Za-z0-9_]*(?::-([^}]*))?\}$/.exec(value);
  if (reference) value = reference[1] ?? '';
  return value === '' ? null : value;
}

export interface ParametriseFaceTuningResult {
  compose: string;
  // Default of each knob, keyed by env var: the template's value, or the
  // knob's fallback when the template has none.
  defaults: Record<string, string>;
  // Env vars with no line in the service block: an override for one of these
  // would have no effect.
  missing: string[];
}

export function parametriseFaceTuning(compose: string): ParametriseFaceTuningResult {
  const lines = compose.split('\n');
  const range = serviceRange(lines);
  const defaults: Record<string, string> = {};
  const missing: string[] = [];

  for (const knob of FACE_TUNING) {
    defaults[knob.key] = knob.fallback;
    const re = lineRegex(knob.key);
    let idx = -1;
    if (range) {
      for (let i = range[0]; i < range[1]; i++) {
        if (re.test(lines[i])) {
          idx = i;
          break;
        }
      }
    }
    if (idx === -1) {
      missing.push(knob.key);
      continue;
    }
    const m = re.exec(lines[idx])!;
    defaults[knob.key] = templateDefault(m[2]) ?? knob.fallback;
    lines[idx] = `${m[1]}${knob.key}: "\${${knob.key}:-${defaults[knob.key]}}"`;
  }

  return { compose: lines.join('\n'), defaults, missing };
}

// faceTuningDefaults gives the default of each knob for a template, keyed by
// env var, without changing the template: what the wizard's fields show
// until the user edits them.
export function faceTuningDefaults(compose: string): Record<string, string> {
  return parametriseFaceTuning(compose).defaults;
}
