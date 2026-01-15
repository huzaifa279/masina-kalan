
export type Language = 'en' | 'ur';

export interface LocalizedString {
  en: string;
  ur: string;
}

export interface VillageInfo {
  introduction: LocalizedString;
  location: LocalizedString;
  history: LocalizedString;
}

export interface Institution {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  image: string;
}

export interface RouteInfo {
  id: string;
  title: LocalizedString;
  steps: LocalizedString[];
}

// Added GalleryItem interface to fix error in components/Gallery.tsx
export interface GalleryItem {
  id: string;
  url: string;
  caption: LocalizedString;
  type: 'image' | 'video';
}

export enum View {
  HOME = 'HOME',
  INTRO = 'INTRO',
  SCHOOLS = 'SCHOOLS',
  MASJIDS = 'MASJIDS',
  ROUTES = 'ROUTES',
  GALLERY = 'GALLERY'
}