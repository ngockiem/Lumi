export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteInfo {
  brandName: string;
  tagline: string;
  footerTagline: string;
  title: string;
  description: string;
  logo: ImageAsset;
  demoNotice: {
    logoSrc: string;
    logoAlt: string;
    prefix: string;
    brand: string;
    suffix: string;
  };
  contact: {
    address: string;
    oldAddress: string;
    hotline: string;
    facebookUrl: string;
    facebookLabel: string;
    mapsUrl: string;
  };
  copyright: string;
}

export interface NavLinkItem {
  id: string;
  href: string;
  label: string;
  decoType: string;
}

export interface HeroRotatorLine {
  text: string;
  colorClass: string;
}

export interface HeroPanelItem extends ImageAsset {
  id: string;
  clipClass: string;
  wrapClass: string;
  imgClass: string;
}

export interface CourseItem {
  key: 'yoga' | 'aerobic' | 'stretching' | 'meditation';
  tabLabel: string;
  selectLabel: string;
  img: string;
  alt: string;
  width: number;
  height: number;
  clipClass: string;
  rimPath: string;
  pace: string;
  room: string;
  title: string;
  desc: string;
  teacher: string;
  schedule: string;
  price: string;
}

export interface StudioRoomItem extends ImageAsset {
  id: string;
  meta: string;
  title: string;
  description: string;
  accentClass: string;
  polyClass: string;
  imgPlacementClass: string;
}

export interface InstructorItem extends ImageAsset {
  id: string;
  name: string;
  quote: string;
  certificate: string;
  certColorClass: string;
  clipClass: string;
  puddleBgClass: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  meta: string;
  authorClass: string;
}

export interface SelectOptionItem {
  value: string;
  label: string;
}

export const siteInfo: SiteInfo;
export const navLinks: NavLinkItem[];
export const heroRotatorLines: HeroRotatorLine[];
export const heroDesktopQuadrants: HeroPanelItem[];
export const heroMobilePanels: HeroPanelItem[];
export const courses: CourseItem[];
export const studioRooms: StudioRoomItem[];
export const instructors: InstructorItem[];
export const testimonials: TestimonialItem[];
export const visitImages: {
  storefront: ImageAsset;
  map: ImageAsset;
};
export const experienceOptions: SelectOptionItem[];
