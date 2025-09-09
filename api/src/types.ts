// Common types for all forms
export interface BaseFormData {
  email: string;
  fullName: string;
  company: string;
  phone: string;
}

// Original cybersecurity form data
export interface CybersecurityFormData extends BaseFormData {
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

// Free plan form data
export interface FreePlanFormData extends BaseFormData {
  contactTime?: string;
  softwareInterestFreePlan: string; // "0" for EPM, "1" for SRA
  datacenters: string; // "20", "30", "10", "40", "60"
}

// Mailchimp subscriber data
export interface MailchimpSubscriberData {
  email_address: string;
  status: 'subscribed' | 'unsubscribed' | 'cleaned' | 'pending';
  merge_fields: Record<string, string>;
  tags?: string[];
}

// API response types
export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

// Azure Functions context type
export interface AzureFunctionContext {
  log: {
    error: (message: string, ...args: any[]) => void;
    info: (message: string, ...args: any[]) => void;
    warn: (message: string, ...args: any[]) => void;
  };
  res: {
    status: number;
    headers: Record<string, string>;
    body: string;
  };
}

// Azure Functions request type
export interface AzureFunctionRequest {
  method: string;
  body: any;
  headers: Record<string, string>;
}
