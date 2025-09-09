// Mailchimp Tag Configuration
// This file allows you to easily customize tags for different form types
// without modifying the main application code.

export const FORM_TAGS = {
  // Main form type tags - Updated to match your actual Mailchimp tags
  CYBERSECURITY_NEWSLETTER: 'scoreapp_CISO',
  FREE_PLAN_REQUEST: 'free_plan',
  DEMO_REQUEST: 'demo',
  CONTACT_FORM: 'demo', // Default to demo for general contact forms
  
  // You can add more form types here
  WEBINAR_REGISTRATION: 'demo',
  WHITEPAPER_DOWNLOAD: 'demo',
  TRIAL_REQUEST: 'free_plan'
};

export const PRODUCT_TAGS = {
  // Product-specific tags
  EPM: 'Endpoint Privilege Management (EPM)',
  SRA: 'Secure Remote Access',
  
  // You can add more products here
  CLOUD_SECURITY: 'Cloud Security',
  IDENTITY_MANAGEMENT: 'Identity Management'
};

export const DATA_CENTER_TAGS = {
  // Data center location tags
  '20': 'US East (Virginia)',
  '30': 'UK (London)',
  '10': 'EU West (Netherlands)',
  '40': 'EU Central (Germany)',
  '60': 'Asia (Singapore)',
  
  // You can add more data centers here
  '50': 'Australia (Sydney)',
  '70': 'Canada (Toronto)'
};

export const INDUSTRY_TAGS = {
  // Industry-specific tags (will be prefixed with "Industry: ")
  healthcare: 'Healthcare',
  finance: 'Finance',
  technology: 'Technology',
  manufacturing: 'Manufacturing',
  retail: 'Retail',
  education: 'Education',
  government: 'Government',
  other: 'Other'
};

export const COMPANY_SIZE_TAGS = {
  // Company size tags (will be prefixed with "Company Size: ")
  '1-10': '1-10 employees',
  '11-50': '11-50 employees',
  '51-200': '51-200 employees',
  '201-500': '201-500 employees',
  '501-1000': '501-1000 employees',
  '1000+': '1000+ employees'
};

// Custom tag prefixes for better organization
export const TAG_PREFIXES = {
  INDUSTRY: 'Industry:',
  COMPANY_SIZE: 'Company Size:',
  PRODUCT: 'Product:',
  DATA_CENTER: 'Data Center:',
  USE_CASE: 'Use Case:',
  REGION: 'Region:',
  SOURCE: 'Source:'
};

// Lead scoring tags (you can use these for automation)
export const LEAD_SCORING_TAGS = {
  HOT_LEAD: 'Hot Lead',
  WARM_LEAD: 'Warm Lead',
  COLD_LEAD: 'Cold Lead',
  QUALIFIED: 'Qualified Lead',
  UNQUALIFIED: 'Unqualified Lead'
};

// Campaign-specific tags
export const CAMPAIGN_TAGS = {
  Q1_2025: 'Q1 2025 Campaign',
  Q2_2025: 'Q2 2025 Campaign',
  CYBERSECURITY_AWARENESS: 'Cybersecurity Awareness Month',
  HOLIDAY_PROMOTION: 'Holiday Promotion'
};

// Custom tag functions for dynamic tag generation
export const generateIndustryTag = (industry: string): string => {
  return `${TAG_PREFIXES.INDUSTRY} ${industry}`;
};

export const generateCompanySizeTag = (size: string): string => {
  return `${TAG_PREFIXES.COMPANY_SIZE} ${size}`;
};

export const generateProductTag = (product: string): string => {
  return `${TAG_PREFIXES.PRODUCT} ${product}`;
};

export const generateDataCenterTag = (dataCenter: string): string => {
  return `${TAG_PREFIXES.DATA_CENTER} ${dataCenter}`;
};

export const generateUseCaseTag = (useCase: string): string => {
  return `${TAG_PREFIXES.USE_CASE} ${useCase}`;
};

export const generateSourceTag = (source: string): string => {
  return `${TAG_PREFIXES.SOURCE} ${source}`;
};
