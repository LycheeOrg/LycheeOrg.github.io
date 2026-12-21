// The scenes of the redesigned homepages (see src/components/widgets/home/HomeVariant.astro).

// Option A: one screenshot per scene.
export const scenesA = [
  {
    id: 'organise',
    label: 'Organise',
    title: 'Organise without limits',
    text: 'Nest albums as deep as you need. Tag, rate and highlight your photos, and let smart albums gather them for you. Then give each album the layout that suits it: justified, masonry, grid, square or list.',
    link: { text: 'Learn more about albums', href: '/docs/usage/albums/' },
    image: {
      src: '/docs/img/features/layout-justified.webp',
      alt: 'The Coastlines album in the justified layout',
    },
  },
  {
    id: 'explore',
    label: 'Explore',
    title: 'Find any photo again',
    text: 'Search your whole library, see your geotagged photos on a map, or jump to any date on the timeline. Face recognition is there if you want it, and it runs on your own hardware.',
    link: { text: 'Learn more about the map', href: '/docs/features/map/' },
    image: {
      src: '/docs/img/features/map.webp',
      alt: 'The map of an album, with its photos placed across Europe',
    },
  },
  {
    id: 'share',
    label: 'Share',
    title: 'Share on your terms',
    text: 'Make an album public, hide it behind a link, or lock it with a password. You decide whether visitors see the originals and whether they can download them. Other users get exactly the rights you give them.',
    link: { text: 'Learn more about sharing', href: '/docs/usage/sharing/' },
    image: {
      src: '/docs/img/usage/album-visibility.webp',
      alt: 'The visibility switches of an album: public, original, hidden, downloadable, password protected',
    },
  },
  {
    id: 'present',
    label: 'Present',
    title: 'Give your photos the stage',
    text: 'Welcome visitors with a landing page, run a slideshow, or turn any screen into a photo frame. Your originals are stored untouched, with their EXIF data one click away.',
    link: { text: 'Learn more about Frame', href: '/docs/features/frame/' },
    image: {
      src: '/docs/img/features/frame.webp',
      alt: 'Frame showing a mountain photo full screen, with the clock and the photo information',
    },
  },
];

// Options B and C: each scene steps through several views.
export const scenesB = [
  {
    id: 'organise',
    label: 'Organise',
    title: 'Organise without limits',
    text: 'Nest albums as deep as you need, and move through them with the album tree. Tag, rate and highlight your photos, and let smart albums gather them for you. Each album gets the layout that suits it.',
    link: { text: 'Learn more about albums', href: '/docs/usage/albums/' },
    views: [
      {
        src: '/img/home/gallery.webp',
        alt: 'The gallery: the smart albums, then the albums',
        path: '/gallery',
      },
      {
        src: '/img/home/album.webp',
        alt: 'The Travel album and its sub-albums Europe, New York and Iceland, with the album tree open',
        path: '/gallery/travel',
      },
      {
        src: '/img/home/sub-album.webp',
        alt: 'The Europe sub-album of Travel: a map of its photos as header, then the photos by year',
        path: '/gallery/travel/europe',
      },
    ],
  },
  {
    id: 'explore',
    label: 'Explore',
    title: 'Find any photo again',
    text: 'Search your whole library, see your geotagged photos on a map, or jump to any date on the timeline. Face recognition is there if you want it, and it runs on your own hardware.',
    link: { text: 'Learn more about the map', href: '/docs/features/map/' },
    views: [
      {
        src: '/docs/img/features/map.webp',
        alt: 'The map of an album, with its photos placed across Europe',
        path: '/map',
      },
      {
        src: '/docs/img/features/photo-faces.webp',
        alt: 'A group photo with a box around each face, and the people in the photo listed in its details',
        path: '/gallery/portraits',
      },
    ],
  },
  {
    id: 'share',
    label: 'Share',
    title: 'Share on your terms',
    text: 'Make an album public, hide it behind a link, or lock it with a password, then hand out its link or QR code. You decide whether visitors see the originals and whether they can download them. Other users get exactly the rights you give them.',
    link: { text: 'Learn more about sharing', href: '/docs/usage/sharing/' },
    views: [
      {
        src: '/docs/img/usage/album-visibility.webp',
        alt: 'The visibility switches of an album: public, original, hidden, downloadable, password protected',
        path: '/gallery/coastlines',
      },
      {
        src: '/img/home/share-card.webp',
        alt: 'The share card of the Coastlines album: its QR code',
        path: '/gallery/coastlines',
      },
    ],
  },
  {
    id: 'present',
    label: 'Present',
    title: 'Give your photos the stage',
    text: 'Welcome visitors with a landing page, run a slideshow, or turn any screen into a photo frame. Your originals are stored untouched, with their EXIF data one click away.',
    link: { text: 'Learn more about Frame', href: '/docs/features/frame/' },
    views: [
      {
        src: '/docs/img/se/landing-classic.webp',
        alt: 'The classic landing page: a full-screen photo, the site title and a link into the gallery',
        path: '/',
      },
      {
        src: '/docs/img/features/frame.webp',
        alt: 'Frame showing a mountain photo full screen, with the clock and the photo information',
        path: '/frame',
      },
    ],
  },
];
