// The content of the Get Lychee SE page (src/pages/get-supporter-edition.astro).
// Titles and descriptions are HTML: the widgets print them as is.
import type { Item, Price, Spec } from '~/types';

export const prices: Price[] = [
  {
    title: 'Free',
    subtitle: 'Optimal choice for personal use.',
    price: 'Free',
    period: 'per month',
    items: [
      {
        description: 'Unlimited users.',
      },
      {
        description: 'Unlimited albums.',
      },
      {
        description: 'Unlimited tags.',
      },
      {
        description: 'Unlimited photo upload.',
      },
      {
        description: 'Facial recognition.',
      },
      {
        description: 'Secured image links.',
      },
    ],
    callToAction: {
      text: 'Get started',
      href: '/docs/getting-started/installation/',
    },
  },
  {
    title: '<span class="text-sky-600 dark:text-sky-300 font-bold">Supporter Edition</span>',
    subtitle: 'Optimal choice if you would like to support the development of Lychee.',
    price: 5,
    period: 'Per Month',
    items: [
      {
        description: 'Same features as the Free Edition.',
        classes: { icon: 'bg-green-700 rounded-full text-white' },
      },
      {
        description: 'Insights on your library.',
        icon: 'tabler:plus',
      },
      {
        description: 'User groups & upload quotas.',
        icon: 'tabler:plus',
      },
      {
        description: 'Anonymous uploads.',
        icon: 'tabler:plus',
      },
      {
        description: 'Watermarking.',
        icon: 'tabler:plus',
      },
      {
        description: 'Extended customizations.',
        icon: 'tabler:plus',
      },
      {
        description: 'more to come...',
        icon: 'tabler:question-mark',
        classes: {
          icon_bg: 'bg-neutral-400',
          icon: 'text-white',
          description: 'text-neutral-400',
        },
      },
    ],
    callToAction: {
      target: '_blank',
      text: 'Support us!',
      href: 'https://github.com/sponsors/LycheeOrg',
    },
    hasRibbon: true,
    ribbonTitle: 'popular',
  },
];

// What Lychee SE looks like: each feature with a screenshot from its documentation page.
export interface Showcase {
  title: string;
  text: string;
  image: string;
  href: string;
}

export const showcase: Showcase[] = [
  {
    title: 'Insights',
    text: 'What your library is made of: cameras, lenses, focal lengths, and when and how you shoot.',
    image: '/docs/img/se/insights.webp',
    href: '/docs/se/insights/',
  },
  {
    title: 'Statistics',
    text: 'The figures of an album, and how often albums and photos are viewed, downloaded and shared.',
    image: '/docs/img/se/album-statistics.webp',
    href: '/docs/se/statistics/',
  },
  {
    title: 'Watermarking',
    text: 'Your own image as a watermark on uploaded and existing photos, while the originals stay untouched.',
    image: '/docs/img/se/watermark-visitor.webp',
    href: '/docs/se/watermarking/',
  },
  {
    title: 'User groups',
    text: 'Share albums with a whole group of users at once, and let group admins manage its members.',
    image: '/docs/img/se/user-groups.webp',
    href: '/docs/se/user-groups/',
  },
  {
    title: 'Landing page',
    text: 'More layouts and animations for the front page of your gallery, with featured photos and albums.',
    image: '/docs/img/se/landing-portfolio.webp',
    href: '/docs/se/landing-page/',
  },
  {
    title: 'Display options',
    text: 'Album headers, highlighted photos, public ratings, Lightroom edits and timeline options.',
    image: '/docs/img/se/lightroom.webp',
    href: '/docs/se/display/',
  },
];

export const products = ['Free', 'Lychee <span class="text-sky-600 dark:text-sky-300">SE</span>'];

export const footnotes = `<sup>*</sup> This table is summary of Lychee's functionalities and does not represent the very large amount of configurations available (350+).<br>
    <sup>**</sup> Some languages are still untranslated. Any translations provided via <a class='text-sky-600 dark:text-sky-300 underline hover:text-sky-400 dark:hover:text-sky-500' href='https://weblate.lycheeorg.dev'>weblate</a> will be appreciated.<br>
    <sup>***</sup> This option is not available on <span class='text-sky-600 dark:text-sky-300'>SE</span> as they are already hidden.<br>
    <sup>****</sup> This option requires the <span class='text-sky-600 dark:text-sky-300'>Pro</span> edition of Lychee which is targeted to professional photographers and users who wish to sell their pictures.`;

export const specs: Spec[] = [
  {
    feature: 'Global',
    isHeader: true,
  },
  {
    feature:
      '<span class="text-black dark:text-neutral-400/50 font-bold">Dark</span> and <span class="text-neutral-500 dark:text-neutral-100  font-bold">Light</span> themes',
    available: [true, true],
  },
  {
    feature: 'Unlimited photo upload',
    available: [true, true],
  },
  {
    feature: 'Unlimited number of albums',
    available: [true, true],
  },
  {
    feature: 'Unlimited number of users',
    available: [true, true],
  },
  {
    feature: 'Multiple languages supported<sup>*</sup><sup>*</sup>',
    available: [true, true],
  },
  {
    feature: 'Worker mode (asynchronous processing)',
    available: [true, true],
  },
  {
    feature:
      'Hide Lychee <span class="text-sky-600 dark:text-sky-300">SE</span> call for actions <sup>*</sup><sup>*</sup><sup>*</sup>',
    available: [true, false],
  },
  {
    feature: 'White label option (remove all mentions of Lychee)',
    available: [false, true],
  },

  {
    feature: 'Photo management',
    isHeader: true,
  },
  {
    feature: 'Full sizes and other variants',
    available: [true, true],
  },
  {
    feature: 'Auto rotation on import',
    available: [true, true],
  },
  {
    feature: 'Exif Data decoding',
    available: [true, true],
  },
  {
    feature: 'GPS reverse geocoding (place names)',
    available: [true, true],
  },
  {
    feature: 'Offline reverse geocoding (local service)',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Zip & download',
    available: [true, true],
  },
  {
    feature: 'Upload by chunks',
    available: [true, true],
  },
  {
    feature: 'Slideshow',
    available: [true, true],
  },
  {
    feature: 'Photo rating (1 to 5 stars)',
    available: [true, true],
  },
  {
    feature: '360° panorama viewer',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Pan & zoom in photo view',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Import XMP star rating & colour label',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Content Credentials (C2PA) validation',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Statistics (download, share, etc.)',
    available: [false, true],
  },
  {
    feature: 'Photo versions: keep, compare & restore',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Color palette extraction',
    available: [false, true],
  },
  {
    feature: 'Auto-resize originals on upload',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Extract zip archives on upload',
    available: [false, true],
  },
  {
    feature: 'Public ratings & rating display options',
    available: [false, true],
  },
  {
    feature: 'Filter & copy names of highlighted photos',
    available: [false, true],
  },
  {
    feature: 'Lightroom develop settings & histogram',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Export edits as Lightroom presets',
    available: [false, true],
    isV8: true,
  },

  {
    feature: 'Album management',
    isHeader: true,
  },
  {
    feature: 'Smart albums',
    available: [true, true],
  },
  {
    feature: 'Smart albums per user',
    available: [true, true],
  },
  {
    feature: 'Unlimited photos per album',
    available: [true, true],
  },
  {
    feature: 'Albums within albums',
    available: [true, true],
  },
  {
    feature: 'Zip & download',
    available: [true, true],
  },
  {
    feature: 'Justified/Masonry/Square photo layouts',
    available: [true, true],
  },
  {
    feature: 'Slideshow with previous & next',
    available: [true, true],
  },
  {
    feature: 'Timeline view',
    available: [true, true],
  },
  {
    feature: 'Embed Album in other websites',
    available: [true, true],
  },
  {
    feature: 'Date scrubber for fast navigation',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Multiple GPX tracks per album',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Photo statistics per album',
    available: [false, true],
  },
  {
    feature: 'Statistics (download, share, etc.)',
    available: [false, true],
  },
  {
    feature: 'Custom album URLs (slugs)',
    available: [false, true],
  },
  {
    feature: 'Best Pictures & My Best Pictures smart albums',
    available: [false, true],
  },
  {
    feature: 'Configurable number of albums per row on mobile',
    available: [false, true],
  },

  {
    feature: 'Per Album customizations',
    isHeader: true,
  },
  {
    feature: 'Customizable sorting',
    available: [true, true],
  },
  {
    feature: 'Customizable Album covers',
    available: [true, true],
  },
  {
    feature: 'Customizable Album header photo',
    available: [true, true],
  },
  {
    feature: 'Customizable thumbs album aspect-ratio',
    available: [true, true],
  },
  {
    feature: 'Customizable photo layout',
    available: [true, true],
  },
  {
    feature: 'Map as album header',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Customizable timeline',
    available: [false, true],
  },

  {
    feature: 'Flow (display albums in a feed like manner)',
    isHeader: true,
  },
  {
    feature: 'Standalone page',
    available: [true, true],
  },
  {
    feature: 'With access control',
    available: [true, true],
  },
  {
    feature: 'Configurable base album',
    available: [true, true],
  },
  {
    feature: 'Custom strategy: opt-in vs auto',
    available: [false, true],
  },
  {
    feature: 'Compact mode for flow cards',
    available: [false, true],
  },
  {
    feature: 'Extensive flow card customizations',
    available: [false, true],
  },

  {
    feature: 'Tagging',
    isHeader: true,
  },
  {
    feature: 'Rename, merge, delete tags in a single view',
    available: [true, true],
  },
  {
    feature: 'Photo listing per tag',
    available: [true, true],
  },
  {
    feature: 'Auto-completion',
    available: [true, true],
  },
  {
    feature: 'Smart Albums by tag selection',
    available: [true, true],
  },
  {
    feature: 'Tags on albums',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Display tags on album view',
    available: [false, true],
  },

  {
    feature: 'Watermarking',
    isHeader: true,
  },
  {
    feature: 'Custom image as watermark',
    available: [false, true],
  },
  {
    feature: 'Customizable scaling, positioning, and opacity',
    available: [false, true],
  },
  {
    feature: 'Watermark existing photos & albums on demand',
    available: [false, true],
  },
  {
    feature: 'Enforce watermarking on upload (no opt-out)',
    available: [false, true],
  },

  {
    feature: 'Timeline',
    isHeader: true,
  },
  {
    feature: 'Standalone page',
    available: [true, true],
  },
  {
    feature: 'Direct date access',
    available: [true, true],
  },
  {
    feature: 'With access control',
    available: [true, true],
  },
  {
    feature: 'Custom granularity',
    available: [false, true],
  },
  {
    feature: 'Custom format',
    available: [false, true],
  },
  {
    feature: 'Custom date scrubber labels',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Configurable magnifying lens',
    available: [false, true],
    isV8: true,
  },

  {
    feature: 'User management',
    isHeader: true,
  },
  {
    feature: 'Login with WebAuthn and Oauth',
    available: [true, true],
  },
  {
    feature: 'Login with LDAP',
    available: [false, true],
  },
  {
    feature: 'Registration page',
    available: [true, true],
  },
  {
    feature: 'Invite links',
    available: [true, true],
  },
  {
    feature: 'Access rights management per album',
    available: [true, true],
  },
  {
    feature: 'Cross-user sharing',
    available: [true, true],
  },
  {
    feature: 'Trust level per user',
    available: [true, true],
  },
  {
    feature: 'Space usage per user',
    available: [false, true],
  },
  {
    feature: 'Upload quota per user',
    available: [false, true],
  },
  {
    feature: 'Admin note per user',
    available: [false, true],
  },
  {
    feature: 'Multi-admin support',
    available: [false, true],
  },
  {
    feature: 'Anonymous uploads to public albums',
    available: [false, true],
  },

  {
    feature: 'User groups',
    isHeader: true,
  },
  {
    feature: 'With group admin (allow delegation)',
    available: [false, true],
  },
  {
    feature: 'With group sharing',
    available: [false, true],
  },
  {
    feature: 'Access rights management per album',
    available: [false, true],
  },

  {
    feature: 'Security',
    isHeader: true,
  },
  {
    feature: 'Password-protected albums',
    available: [true, true],
  },
  {
    feature: 'Private gallery (login required)',
    available: [true, true],
  },
  {
    feature: 'Gallery-wide password for visitors',
    available: [true, true],
  },
  {
    feature: 'Hotlink protection',
    available: [true, true],
  },
  {
    feature: 'AES-Secured links',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Hide EXIF details & file names from visitors',
    available: [false, true],
  },
  {
    feature: 'Restrict downloadable photo sizes',
    available: [false, true],
  },
  {
    feature: 'Security advisories check',
    available: [true, true],
  },

  {
    feature: 'Modules',
    isHeader: true,
  },
  {
    feature: 'Landing page',
    available: [true, true],
  },
  {
    feature: 'Extra landing page layouts & animations',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Featured content on landing page',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Map view',
    available: [true, true],
  },
  {
    feature: 'RSS Feed',
    available: [true, true],
  },
  {
    feature: 'Sensitive albums',
    available: [true, true],
  },
  {
    feature: 'Basic search functions',
    available: [true, true],
  },
  {
    feature: 'Frame display',
    available: [true, true],
  },
  {
    feature: 'Frame clock & info overlays',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Facial Recognition',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Person albums',
    available: [true, true],
    isV8: true,
  },
  {
    feature: 'Personal favourites',
    available: [false, true],
  },
  {
    feature: 'Renaming rules on import/upload',
    available: [false, true],
  },
  {
    feature: 'Contact form',
    available: [false, true],
  },
  {
    feature: 'Sensitive content detection',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Birthdates & ages of people',
    available: [false, true],
    isV8: true,
  },
  {
    feature: 'Live metrics (recent activity)',
    available: [false, true],
  },

  {
    feature: 'Sync with local directories',
    isHeader: true,
  },
  {
    feature: 'Import via CLI',
    available: [true, true],
  },
  {
    feature: 'Import via Web UI',
    available: [true, true],
  },
  {
    feature: 'Fast duplicate detection by filename/title',
    available: [true, true],
  },
  {
    feature: 'Duplicate detection by hash',
    available: [true, true],
  },
  {
    feature: 'Import from directories as full tree',
    available: [true, true],
  },
  {
    feature: 'Optional removal of albums when not found in sub-directories',
    available: [true, true],
  },
  {
    feature: 'Optional removal of photos when not found in directories',
    available: [true, true],
  },

  {
    feature: 'Administration',
    isHeader: true,
  },
  {
    feature: 'Logs',
    available: [true, true],
  },
  {
    feature: 'API documentation',
    available: [true, true],
  },
  {
    feature: 'Diagnostics tools',
    available: [true, true],
  },
  {
    feature: 'Maintenance page',
    available: [true, true],
  },
  {
    feature: 'Duplicates Finding',
    available: [true, true],
  },
  {
    feature: 'Duplicate search by title & within albums',
    available: [false, true],
  },
  {
    feature: 'Full manual settings control',
    available: [true, true],
  },
  {
    feature: 'Upload moderation',
    available: [true, true],
  },
  {
    feature: 'Insights on your installation',
    available: [false, true],
  },

  {
    feature: 'Professional tools ****',
    isHeader: true,
    isPro: true,
  },
  {
    feature: 'Enhanced album header (title style, position & focus point)',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Control who sees highlighted photos',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Culling: pick, reject & colour labels',
    available: [false, true],
    isPro: true,
    isV8: true,
  },
  {
    feature: 'Comments on albums & photos (guests optional)',
    available: [false, true],
    isPro: true,
    isV8: true,
  },
  {
    feature: 'Sign-in by magic link (email)',
    available: [false, true],
    isPro: true,
    isV8: true,
  },

  {
    feature: 'Webshop integration ****',
    isHeader: true,
    isPro: true,
  },
  {
    feature: 'Custom pricing',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Custom sizes & license type',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Support prints (no integration with printing services)',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Basket control flow',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Mollie payment integration',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'PayPal payment integration',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Offline payment support',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Order administration',
    available: [false, true],
    isPro: true,
  },
  {
    feature: 'Download links management',
    available: [false, true],
    isPro: true,
  },
];

// What people ask before supporting: the short answers, shown under the prices.
export const reassurances = [
  {
    icon: 'tabler:license',
    title: 'Same MIT license',
    text: 'Both editions are open source, under the same license.',
  },
  {
    icon: 'tabler:brand-github',
    title: 'Code on GitHub',
    text: 'The code of the Supporter Edition is public, like the rest of Lychee.',
  },
  {
    icon: 'tabler:server-2',
    title: 'No instance limit',
    text: 'Use your personal license key on as many Lychee instances as you have.',
  },
  {
    icon: 'tabler:gift',
    title: 'A complete Free Edition',
    text: 'It is not crippled: new versions bring features to both editions.',
  },
  {
    icon: 'tabler:eye',
    title: 'Look before you support',
    text: 'Turn on “Preview Lychee SE features” in the Settings to see what SE adds.',
  },
];

export const faqs: Item[] = [
  {
    title: 'How do I get the Supporter Edition? How do I register it?',
    description:
      "Support us via <a href='https://github.com/sponsors/LycheeOrg' class='text-default hover:text-sky-600 hover:dark:text-sky-300'>GitHub Sponsors</a>, then log in with your GitHub account on <a href='https://keygen.lycheeorg.dev' class='text-default hover:text-sky-600 hover:dark:text-sky-300'>keygen.lycheeorg.dev</a> to retrieve your personal license key.\
        If you support us directly via Open Collective, please contact us by mail or via discord to get your personal license key.<br/><br/>\
        Once you have your license key, open the <span class='font-semibold dark:text-neutral-300'>Settings</span> and enter it in the <span class='font-semibold dark:text-neutral-300'>Lychee SE</span> section.\
        You can also open the <span class='font-semibold dark:text-neutral-300'>About Lychee</span> dialog from the <span class='font-semibold dark:text-neutral-300'>Left menu</span> and follow the registration link.",
  },
  {
    title: 'What is the difference between the Free and Supporter Edition?',
    description:
      'The <span class="font-bold dark:text-neutral-200">Free</span> Edition is a great choice for personal use, offering unlimited albums, users, and photo uploads.<br/> \
        <span class="font-bold dark:text-neutral-200">Lychee</span> <span class="text-sky-600 dark:text-sky-300 font-bold">SE</span> includes all the features of the Free Edition, plus some exclusive features as a thank-you for supporting the development of Lychee.',
  },
  {
    title: 'What is the Pro edition mentioned in the feature comparison table?',
    description:
      'The <span class="font-bold dark:text-neutral-200">Pro</span> edition is a small addon on top of <span class="font-bold dark:text-neutral-200">Lychee</span> <span class="text-sky-600 dark:text-sky-300 font-bold">SE</span> that is targeted towards professional photographers and businesses.\
        It includes all the features of the Supporter Edition plus a <span class="font-bold">webshop integration to sell your pictures</span> (Mollie, PayPal or offline payments), and professional tools such as culling with pick, reject &amp; colour labels, comments on albums and photos, enhanced album headers, and sign-in by magic link.\
        Pro is granted with a higher sponsorship tier: depending on your support to Lychee, you may already have access to it.',
  },
  {
    title:
      'I am running an old version of Lychee and I want to upgrade to the latest version.<br>Will I be losing features if I do not use the Supporter Edition?',
    description:
      '<span class="dark:text-neutral-200 font-semibold">No</span>. New versions of Lychee bring new features to both editions, and some features even move from <span class="font-bold dark:text-neutral-200">Lychee</span> <span class="text-sky-600 dark:text-sky-300 font-bold">SE</span> to the Free Edition: for example, AES-secured links are available to everyone in version 8.<br/>\
        The Free Edition has not been crippled to incentivise you to upgrade to <span class="font-bold dark:text-neutral-200">Lychee</span> <span class="text-sky-600 dark:text-sky-300 font-bold">SE</span>. We are not in that kind of mindset. We want you to use Lychee, and we want you to be happy with it.',
  },
  {
    title: 'Is there a trial period for the Supporter Edition?',
    description:
      "Unfortunately, we do not offer trial periods nor refunds. For this reason we recommend that you try the Free Edition first to see if Lychee fits your needs as it already comes packed with a lot of features.<br/><br/>\
        To get an idea of what <span class='font-bold dark:text-neutral-200'>Lychee</span> <span class='text-sky-600 dark:text-sky-300 font-bold'>SE</span> adds, open the <span class='font-semibold dark:text-neutral-300'>Settings</span> and turn on <span class='font-semibold dark:text-neutral-300'>Preview Lychee SE features</span>: the exclusive features are then shown in the interface, without being unlocked.",
  },
  {
    title: 'My license key has expired, or I lost it. What should I do?',
    description:
      "License keys are rotated regularly. When your key expires, Lychee falls back to the Free Edition and the <span class='font-semibold dark:text-neutral-300'>Settings</span> page tells you so. Your photos and settings are kept; only the exclusive features are disabled until you enter the new key.<br/><br/>\
        Retrieve your key, new or lost, at <a href='https://keygen.lycheeorg.dev' class='text-default hover:text-sky-600 hover:dark:text-sky-300'>keygen.lycheeorg.dev</a>.\
        Better yet, create an API token on keygen.lycheeorg.dev and add it to your <code>.env</code> file as <code>KEYGEN_API_KEY</code>: Lychee will then fetch the new key automatically when an administrator logs in.",
  },
  {
    title: 'Is there a limit on the number of Lychee instances I can use my license key on?',
    description:
      '<span class="dark:text-neutral-200 font-semibold">No</span>. You can use your personal license key on as many instances of Lychee as you have.',
  },
  {
    title: 'I want to contribute to Lychee, where does my code fall between the Free and the Supporter Edition?',
    description:
      "That is a good question, and it really boils down to what you are adding/modifying. Our general rule of thumb is that:\
        <ul class='list-disc list-inside text-muted'>\
        <li class='mt-3 sm:mt-1.5'>if you are <span class='font-bold dark:text-neutral-200'>adding a new feature</span> to Lychee that is not already part of the core, \
        we will include it in the <span class='font-bold dark:text-neutral-200'>Free Edition</span>.</li>\
        <li class='mt-3 sm:mt-0'>If you are <span class='font-bold dark:text-neutral-200'>improving a feature</span> that is part of the <span class='font-bold dark:text-neutral-200'>Free Edition</span>, that improvement will be included in the <span class='font-bold dark:text-neutral-200'>Free Edition</span>.</li>\
        <li class='mt-3 sm:mt-0'>If you are <span class='font-bold dark:text-neutral-200'>improving a feature</span> that is part of <span class='font-bold dark:text-neutral-200'>Lychee</span> <span class='text-sky-600 dark:text-sky-300 font-bold'>SE</span>, that feature will have to stay in <span class='font-bold dark:text-neutral-200'>Lychee</span> <span class='text-sky-600 dark:text-sky-300 font-bold'>SE</span>.</li>\
        </ul>\
        <p class='text-muted mt-3 sm:mt-1.5'>It is as simple as that and any other way would not be fair to our users.</p>",
  },
  {
    title: 'Is there a different code license between the Free and the Supporter Edition?',
    description:
      'No. <span class="dark:text-neutral-200 font-semibold">The license is the same</span> for both editions: the <a href="/license" class="text-default hover:text-sky-600 hover:dark:text-sky-300">MIT license</a>.\
        Lychee remains fully Open Source. And as crazy as it sounds, the code of the Supporter Edition is fully available on GitHub.',
  },
  {
    title: 'I no longer use Lychee, how do I stop my subscription?',
    description:
      'You can manage your sponsorship subscription directly on GitHub. Read more about it on the <a href="https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-sponsors/downgrading-a-sponsorship" class="text-default hover:text-sky-600 hover:dark:text-sky-300">GitHub documentation</a>.',
  },
  {
    title: 'I had a lifetime license, but I deleted my account on keygen.lycheeorg.dev, how can I retrieve it?',
    description:
      'We are fully GDPR compliant. <span class="text-default">If you deleted your account on keygen.lycheeorg.dev, your data has been permanently erased</span>. That includes all the records of your transactions. You will need to contact us directly via mail or discord to verify your previous support and retrieve a new license key.',
  },
];
