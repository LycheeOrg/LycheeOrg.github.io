// The texts shared by the redesigned About pages.

export const mission = [
  'We aim to maintain a free open-source photography library with high quality of code.',
  'Being in control of our own data, our own pictures is something that we value above all.',
];

export const values = [
  {
    icon: 'tabler:code',
    title: 'High quality software',
    text: 'We pride ourselves on applying best practices in software development. This includes testing, static analysis, proper design pattern & architecture.',
  },
  {
    icon: 'tabler:git-pull-request',
    title: 'Open',
    text: 'To encourage active collaboration, Lychee strongly encourages pull requests, not just bug reports. We are also open to suggestions and new ideas for future improvements.',
  },
  {
    icon: 'tabler:shield-check',
    title: 'Ethical practices',
    text: 'Lychee is all about staying in control of your data. The gallery comes out of the box without any analytics or other tracking mechanism. Your privacy is one of our priorities.',
  },
];

export const structure = 'LycheeOrg works as a Do What You Want Structure.';

export const doWhatYouWant = [
  { icon: 'tabler:devices-check', title: 'If you feel like just doing reviews,', text: 'then just do that.' },
  { icon: 'tabler:devices-plus', title: 'If you feel like adding new functionalities,', text: 'then do that.' },
  { icon: 'tabler:bug-off', title: 'If you feel like fixing bugs,', text: 'then do that.' },
  { icon: 'tabler:hammer', title: 'If you feel like fixing things that annoy you,', text: 'then do that.' },
];

// The ways to help with one's time; supporting Lychee has its own band (SupportCta.astro).
export const involved = [
  {
    icon: 'tabler:git-pull-request',
    title: 'Join the team',
    text: 'Lychee strongly encourages pull requests, not just bug reports.',
    action: { text: 'Lychee on GitHub', href: 'https://github.com/LycheeOrg/Lychee', icon: 'tabler:brand-github' },
  },
  {
    icon: 'tabler:language',
    title: 'Translate',
    text: 'It only takes a little bit of your time, but it greatly helps us.',
    action: { text: 'Translate now', href: 'https://weblate.lycheeorg.dev/engage/lycheeorg/', icon: 'tabler:language' },
  },
];
