export interface Project {
  id: string;
  title: string;
  slug: string;
  client: string;
  category: 'Branding' | 'Affiches' | 'Réseaux sociaux' | 'Packaging' | 'Identité visuelle' | 'Print' | 'Web Design' | 'Digital' | 'Motion' | 'Web';
  year: string;
  excerpt: string;
  description: string;
  challenge: string;
  solution: string;
  artDirection: string;
  results: string;
  coverImage: string;
  gallery: string[];
  mockupImages: string[];
  featured: boolean;
  tags: string[];
  colSpan?: string;
  aspect?: string;
  nextSlug?: string;
  nextTitle?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  features: string[];
  previewImage: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: 'Design' | 'Branding' | 'IA' | 'Entrepreneuriat' | 'Marketing' | 'Digital' | 'Packaging';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  readTime: string;
  date: string;
  coverImage: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface ClientPartner {
  id: string;
  name: string;
  sector: string;
  logoText: string;
}

export interface Formation {
  id: string;
  title: string;
  edition: string;
  tagline: string;
  description: string;
  duration: string;
  level: string;
  modules: string[];
  highlights: string[];
  ctaText: string;
}
