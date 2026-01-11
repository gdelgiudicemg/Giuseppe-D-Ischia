export type Language = 'it' | 'de';

export interface Translation {
  it: string;
  de: string;
}

export interface Translations {
  hero: {
    title: Translation;
    subtitle: Translation;
    description: Translation;
    cta: Translation;
  };
  about: {
    title: Translation;
    text1: Translation;
    text2: Translation;
  };
  music: {
    title: Translation;
  };
  booking: {
    title: Translation;
    description: Translation;
    payButton: Translation;
  };
  contact: {
    title: Translation;
    namePlaceholder: Translation;
    emailPlaceholder: Translation;
    messagePlaceholder: Translation;
    submitButton: Translation;
  };
}
