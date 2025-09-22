// API service for form submissions
export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

export interface FreePlanFormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  contactTime?: string;
  softwareInterestFreePlan: string;
  datacenters: string;
}

export interface CybersecurityFormData {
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

export interface DemoFormData {
  fullName: string;
  companyName: string;
  country: string;
  phone: string;
  workEmail: string;
  products: string[];
}

// Base API configuration - for development, use relative paths; for production, update this URL
const API_BASE_URL = '/api';

// Generic API call function
async function apiCall<T>(endpoint: string, data: any): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || result.error || `HTTP ${response.status}`);
    }

    return result;
  } catch (error) {
    console.error(`API call to ${endpoint} failed:`, error);
    throw error;
  }
}

// Free Plan Form API
export const submitFreePlanForm = async (formData: FreePlanFormData): Promise<ApiResponse> => {
  return apiCall<ApiResponse>('/form/free-plan-submit', formData);
};

// Cybersecurity Form API
export const submitCybersecurityForm = async (formData: CybersecurityFormData): Promise<ApiResponse> => {
  return apiCall<ApiResponse>('/form/submit', formData);
};

// Demo Form API
export const submitDemoForm = async (formData: DemoFormData): Promise<ApiResponse> => {
  return apiCall<ApiResponse>('/form/demo-submit', formData);
};

// Health check API
export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/form/health`);
    return response.ok;
  } catch {
    return false;
  }
};
