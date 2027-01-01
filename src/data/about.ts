// The people of the redesigned About pages (see src/components/widgets/about/).

export interface Person {
  // GitHub login and numeric id: the id gives the avatar.
  login: string;
  id: number;
  name?: string;
  role?: string;
  badge?: 'Creator' | 'Top contributor' | 'Rock star';
}

export const avatar = (person: Person, size = 160) =>
  `https://avatars.githubusercontent.com/u/${person.id}?v=4&s=${size}`;
export const profile = (person: Person) => `https://github.com/${person.login}`;

export const team: Person[] = [
  { login: 'ildyria', id: 627094, name: 'Benoît Viguier', role: 'Main developer' },
  { login: 'd7415', id: 1611702, name: 'Martin Stone', role: 'Main reviewer' },
  { login: 'mlapaglia', id: 4184746, name: 'Matt LaPaglia', role: 'Developer' },
  { login: 'JasonMillward', id: 1149781, name: 'Jason', role: 'Reviewer' },
  { login: 'cdzombak', id: 102904, name: 'Chris Dzombak', role: 'Developer' },
  { login: 'tkulev', id: 149415, name: 'Tihomil Kulev', role: 'Developer' },
];

export const pastContributors: Person[] = [
  { login: 'kamil4', id: 16415200, name: 'Kamil Iskra', badge: 'Top contributor' },
  { login: 'nagmat84', id: 7428426, name: 'Matthias Nagel', badge: 'Rock star' },
  { login: 'electerious', id: 499088, name: 'Tobias Reich', badge: 'Creator' },
  { login: 'qwerty287', id: 80460567, badge: 'Top contributor' },
  { login: 'tmp-hallenser', id: 1869257 },
  { login: 'LudovicRousseau', id: 398496 },
  { login: 'roblandry', id: 1853884 },
  { login: 'alex-phillips', id: 3135216 },
  { login: 'hermzz', id: 129883, name: 'Hermann Käser' },
  { login: 'clementlamoureux', id: 2447419 },
  { login: 'bennetscience', id: 3878010, name: 'Brian' },
  { login: 'ppshobi', id: 8536607, name: 'Shobi' },
  { login: 'sancsin', id: 75096844 },
];

export const researchers: Person[] = [
  { login: '5ud0er', id: 88728909 },
  { login: 'WojciechCiemski', id: 223643001 },
  { login: 'UmutCPP', id: 176404269, name: 'Ahmet Umut Oğurlu' },
  { login: 'zveua', id: 245133483 },
  { login: 'morimori-dev', id: 60306789, name: 'Nozomu Sasaki — Paul' },
  { login: 'elhackereticoai', id: 73398798, name: 'elhackeretico' },
  { login: 'Nonbangkok', id: 46278090, name: 'Kittitouch Thipmontha' },
  { login: 'luuhung1217', id: 102791339, name: 'hung' },
  { login: 'geo-chen', id: 2404584, name: 'George Chen' },
  { login: 'offensiveee', id: 263050135, name: 'ASSAF' },
  { login: 'TheBullRing', id: 253538337 },
  { login: 'wooseokdotkim', id: 121649701 },
  { login: 'de3erve-hunter', id: 293707138 },
  { login: 'Alpastx', id: 93777011, name: 'Alpesh Bhagwatkar' },
  { login: 'd3do-23', id: 73107878, name: 'Wu Wenhao' },
  { login: 'skeletonsec', id: 298925831 },
  { login: 'Zyy0530', id: 202744044, name: 'Ziyue Wang' },
  { login: 'lzhou1110', id: 12844719, name: 'Liyi Zhou' },
  { login: 'Str1ckl4nd', id: 73695323, name: 'Strick Sheng' },
  { login: 'mauriceng98', id: 97803816, name: 'Maurice Ng' },
  { login: '7thParkk', id: 91473103, name: 'Chenchen Yu' },
  { login: 'adrbogacz', id: 9935142 },
  { login: 'anzal1', id: 77688078, name: 'Anzal Husain Abidi' },
  { login: 'Tan-JunWei', id: 154392299, name: 'Tan Jun Wei' },
  { login: 'lml20000827', id: 50837611 },
  { login: '0xpack', id: 297284822, name: 'gudangkantong' },
  { login: 'dersefurkan', id: 293018872, name: 'Furkan Derse' },
  { login: 'RahilSahu', id: 103431204, name: 'Rahil Sahu' },
  { login: 'z3r4kdev', id: 112436208, name: 'Raphael Marques' },
  { login: 'adityasunny06help-coder', id: 251592748, name:'Aditay Kumar' },
  { login: 'y3zier', id: 10981709, name: 'Adam Jezierski' },
];
