// Section backgrounds - Edit these URLs to change section images
export interface SectionBackground {
  image: string;
  title: string;
  subtitle: string;
}

export const sectionBackgrounds: Record<string, SectionBackground> = {
  hero: {
    image: 'https://images.unsplash.com/photo-1570076065757-b2891f96cadd?w=1600&auto=format&fit=crop&q=80',
    title: 'Discover Ancient Treasures',
    subtitle: 'Egyptian Artifacts & Heritage'
  },
  contact: {
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1600&auto=format&fit=crop&q=80',
    title: 'Get In Touch',
    subtitle: 'Connect with our curators'
  }
};

export type SectionBackgrounds = typeof sectionBackgrounds;
