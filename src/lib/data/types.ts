import { ElementType } from "react";

// --- EXISTING TYPES ---
export interface Brand {
  id: number;
  name: string;
  logoUrl: string;
}

export interface HowItWorksStep {
  id: number;
  step: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
  ctaText: string;
  href: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: ElementType;
}

export interface Testimonial {
  id: number | string;
  name: string;
  role: string;
  project: string;
  location: string;
  avatar: string;
  rating: number;
  comment: string;
}

// --- ABOUT PAGE TYPES ---
export interface StatItem {
  id: number;
  count: string;
  label: string;
  icon: ElementType;
}

export interface ValueItem {
  icon: ElementType;
  title: string;
  description: string;
}

// --- CONTACT PAGE TYPES ---
export interface ContactInfoItem {
  icon: ElementType;
  title: string;
  value: string;
  href: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

// --- PORTFOLIO PAGE TYPES ---
export interface PortfolioProject {
  id: number | string;
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  location: string;
  year: string;
  imageUrl: string;
  description: string;
}

export interface PortfolioProjectDetail extends PortfolioProject {
  duration: string;
  landArea: string;
  buildingArea: string;
  challenge: string;
  solution: string;
  gallery: string[];
  features: string[];
}

export interface CategoryOption {
  key: string;
  label: string;
}

// --- SERVICES PAGE TYPES ---
export interface DetailedService {
  id: string;
  icon: ElementType;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  features: string[];
}
// --- SERVICES (dari database) ---
export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  order: number;
  imageUrl: string;
  features: string[];
}
