// Common type definitions for the application

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject?: string;
}

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  travelers: number;
  budget?: string;
  specialRequests?: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  price?: number;
  duration?: string;
  rating?: number;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  features?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  comment: string;
  destination?: string;
  date?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
