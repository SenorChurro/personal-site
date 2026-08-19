export type Language = 'en' | 'ja';

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface ExpertiseArea {
  title: string;
  description: string;
  skills: string[];
}

export interface Content {
  nav: {
    home: string;
    about: string;
    experience: string;
    expertise: string;
    contact: string;
  };
  sections: {
    about: string;
    experience: string;
    expertise: string;
    contact: string;
  };
  hero: {
    tagline: string;
    intro: string;
    cta: string;
    stats: {
      years: string;
      projects: string;
      teamMembers: string;
    };
  };
  about: {
    paragraphs: string[];
    highlights: string[];
  };
  experience: ExperienceItem[];
  expertise: ExpertiseArea[];
  contact: {
    intro: string;
    availableFor: string;
    availability: string[];
    emailLabel: string;
    locationLabel: string;
    location: string;
  };
  footer: {
    builtWith: string;
    privacyLabel: string;
    privacyNotice: string;
  };
}
