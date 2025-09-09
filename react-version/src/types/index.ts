// Form data types
export interface ContactFormData {
  FNAME: string;
  LNAME: string;
  EMAIL: string;
  COMPANY: string;
  JOBTITLE: string;
  INDUSTRY: string;
  CHALLENGES: string;
  topics: string[];
  gdprConsent: boolean;
}

// Industry options
export interface IndustryOption {
  value: string;
  label: string;
}

// Cybersecurity trend data
export interface CybersecurityTrend {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'emerging' | 'info';
  category: string;
  icon: string;
}

// Chart data types
export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  tension?: number;
  fill?: boolean;
  borderWidth?: number;
}

// API response types
export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

// Navigation item
export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
  className?: string;
}

// Hero section data
export interface HeroSection {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
}

// Footer section data
export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

// Social media link
export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}
