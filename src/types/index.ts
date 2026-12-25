export interface Word {
  tibetan: string;
  phonetics: string;
  translation: string;
}

export type PhraseType = 'normal' | 'mantra' | 'mantra-main' | 'instructions' | 'colophon' | 'image' | 'image-row' | 'repeat-btn' | 'nav-btn' | 'no-translation' | 'space' | 'tara-stance-header' | 'stance-title';

export interface Phrase {
  id: string;
  type: PhraseType;
  tibetan: string;
  phonetics: string;
  translation: string;
  words: Word[];
  src?: string;
  srcs?: string[];
  stanceNumber?: number;
  targetId?: string;
  audioTimestamp?: number;
  navBack?: boolean;
  showWithThoungma?: boolean;
  hideWithThoungma?: boolean;
  altTargetId?: string;
  altTargetFrom?: string;
}

export interface Section {
  id: string;
  title: string;
  subtitle?: boolean;
  phrases: Phrase[];
  audioTimestamp?: number;
}

export type AppLang = "fr" | "en" | "de" | "es";

export interface PracticeText {
  id: string;
  title: string;
  longTitle?: string;
  tibetanTitle: string;
  shortTibetanTitle?: string;
  sections: Section[];
  tibetanOnly?: boolean;
  audioSrc?: string;
  thumbnail?: string;
  thumbnailLogo?: string;
  thumbnails?: string[];
  comingSoon?: boolean;
  lang?: AppLang;
  baseId?: string;
}

export type DisplayMode = 'tibetan' | 'phonetics';
export type InteractionMode = 'click' | 'fixed' | 'scroll';
