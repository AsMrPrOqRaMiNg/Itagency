export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
  features: string[];
  deliverables: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Web Development' | 'Mobile Apps' | 'UI/UX Design' | 'Branding';
  categoryLabel: string;
  image: string;
  description: string;
  client: string;
  year: string;
  tags: string[];
  metrics: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  originalPrice: number;
  isPopular?: boolean;
  features: {
    text: string;
    included: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface QuoteFormData {
  selectedServices: string[];
  budget: string;
  timeline: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectDetails: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickReplies?: string[];
}
