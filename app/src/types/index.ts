// Re-export types from store for convenience
export type {
  User,
  TravelPreferences,
  Expense,
  Budget,
  Offer,
  Service,
  ChatMessage,
} from '@/store/useStore';

// Additional Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  isEnterprise?: boolean;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  readTime: string;
  author: string;
  date: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  avgPrice: number;
  rating: number;
}
