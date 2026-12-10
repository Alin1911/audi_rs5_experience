export const ASSETS = {
  images: {
    hero: '/assets/images/hero_44ac6aa2.jpg',
    heroDark: '/assets/images/hero-dark_3a0fe427.jpg',
    rear: '/assets/images/rear_6bb4d558.jpg',
    interior: '/assets/images/interior_932f185a.jpg',
    wheel: '/assets/images/wheel_dfe7077c.jpg',
  },
  videos: {
    heroReveal: '/assets/videos/hero-reveal_ba069496_1080p.mp4',
    exterior: '/assets/videos/exterior_0fb3b679_1080p.mp4',
    interior: '/assets/videos/interior_71a21e1e_1080p.mp4',
  },
} as const

export interface GalleryPlate {
  id: string
  index: string
  src: string
  alt: string
  title: string
  caption: string
  detail: string
  aspectClass: string
  objectPosition?: string
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'front-illuminated',
    index: '01',
    src: ASSETS.images.hero,
    alt: '2024 Audi RS 5 Sportback B9.5 in Daytona Grey beneath an architectural concrete skylight',
    title: 'Architectural Presence',
    caption: 'Daytona Grey Metallic beneath raw board-formed concrete.',
    detail: 'Singleframe honeycomb grille · Black Optics · Matrix LED',
    aspectClass: 'md:col-span-8 aspect-[16/10]',
    objectPosition: 'center center',
  },
  {
    id: 'front-shadow',
    index: '02',
    src: ASSETS.images.heroDark,
    alt: '2024 Audi RS 5 Sportback emerging from darkness with illuminated LED daytime running lights',
    title: 'After Dark Signature',
    caption: 'Precision light geometry carving through obsidian shadow.',
    detail: 'Laser-accented Matrix LED headlamps · Sculpted hood creases',
    aspectClass: 'md:col-span-4 aspect-[4/3] md:aspect-auto',
    objectPosition: '68% center',
  },
  {
    id: 'wheel-braking',
    index: '03',
    src: ASSETS.images.wheel,
    alt: 'Close-up of gloss-black 20-inch RS alloy wheel, cross-drilled brake rotor, and red RS caliper',
    title: 'Deceleration Hardware',
    caption: 'Forged stance framing ventilated cross-drilled steel discs.',
    detail: '20-inch milled alloy · 6-piston red RS monobloc calipers',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'cockpit',
    index: '04',
    src: ASSETS.images.interior,
    alt: '2024 Audi RS 5 Sportback driver cockpit with carbon twill inlays, Alcantara wheel, and red-stitched RS sport seats',
    title: 'Driver-Focused Cockpit',
    caption: 'Carbon twill, Dinamica microfiber, and honeycomb-stitched leather.',
    detail: 'Audi Virtual Cockpit Plus · RS Sport seats · Crimson ambient contour',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
    objectPosition: 'center center',
  },
  {
    id: 'rear-stance',
    index: '05',
    src: ASSETS.images.rear,
    alt: 'Three-quarter rear view of the 2024 Audi RS 5 Sportback showing illuminated red tail lights and dual oval exhausts',
    title: 'Unmistakable Departure',
    caption: 'Widened quattro haunches terminating in dual RS oval tailpipes.',
    detail: 'Dynamic LED rear signature · Gloss-black RS diffuser · Sportback fastback silhouette',
    aspectClass: 'md:col-span-12 aspect-[16/9] md:aspect-[21/9]',
    objectPosition: '60% 58%',
  },
]
