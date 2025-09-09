// Security module implementing OWASP best practices
import { AzureFunctionContext, AzureFunctionRequest } from './types';

// Security configuration
export const SECURITY_CONFIG = {
  // Rate limiting
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100, // Max requests per window
    BURST_LIMIT: 20, // Max burst requests
  },
  
  // CSRF protection
  CSRF: {
    TOKEN_LENGTH: 32,
    EXPIRY_MS: 24 * 60 * 60 * 1000, // 24 hours
  },
  
  // Input validation
  VALIDATION: {
    MAX_STRING_LENGTH: 1000,
    MAX_EMAIL_LENGTH: 254,
    MAX_PHONE_LENGTH: 20,
    ALLOWED_COUNTRIES: new Set([
      'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
      'France', 'Netherlands', 'Singapore', 'Japan', 'India', 'Brazil'
    ]),
  },
  
  // Security headers
  HEADERS: {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  }
};

// Rate limiting store (in production, use Redis or similar)
interface RateLimitEntry {
  count: number;
  resetTime: number;
  burstCount: number;
  lastRequest: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Rate limiting middleware
export function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  
  if (!entry || now > entry.resetTime) {
    // New window or expired entry
    rateLimitStore.set(ip, {
      count: 1,
      resetTime: now + SECURITY_CONFIG.RATE_LIMIT.WINDOW_MS,
      burstCount: 1,
      lastRequest: now
    });
    return { allowed: true };
  }
  
  // Check burst limit (requests within 1 second)
  const timeSinceLastRequest = now - entry.lastRequest;
  if (timeSinceLastRequest < 1000) {
    if (entry.burstCount >= SECURITY_CONFIG.RATE_LIMIT.BURST_LIMIT) {
      return { allowed: false, retryAfter: 1000 - timeSinceLastRequest };
    }
    entry.burstCount++;
  } else {
    entry.burstCount = 1;
  }
  
  // Check overall rate limit
  if (entry.count >= SECURITY_CONFIG.RATE_LIMIT.MAX_REQUESTS) {
    return { allowed: false, retryAfter: entry.resetTime - now };
  }
  
  entry.count++;
  entry.lastRequest = now;
  return { allowed: true };
}

// Input validation and sanitization
export function validateAndSanitizeInput(input: any, fieldName: string): { valid: boolean; value?: any; error?: string } {
  if (input === null || input === undefined) {
    return { valid: false, error: `${fieldName} is required` };
  }
  
  const stringValue = String(input).trim();
  
  // Check length limits
  if (stringValue.length > SECURITY_CONFIG.VALIDATION.MAX_STRING_LENGTH) {
    return { valid: false, error: `${fieldName} is too long (max ${SECURITY_CONFIG.VALIDATION.MAX_STRING_LENGTH} characters)` };
  }
  
  // Field-specific validation
  switch (fieldName.toLowerCase()) {
    case 'email':
      return validateEmail(stringValue);
    case 'phone':
      return validatePhone(stringValue);
    case 'country':
      return validateCountry(stringValue);
    case 'fullname':
    case 'full_name':
      return validateFullName(stringValue);
    case 'company':
    case 'company_name':
      return validateCompany(stringValue);
    default:
      return { valid: true, value: stringValue };
  }
}

// Email validation
function validateEmail(email: string): { valid: boolean; value?: string; error?: string } {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (email.length > SECURITY_CONFIG.VALIDATION.MAX_EMAIL_LENGTH) {
    return { valid: false, error: 'Email is too long' };
  }
  
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  // Prevent common injection patterns
  if (email.includes('<script>') || email.includes('javascript:') || email.includes('data:')) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  return { valid: true, value: email.toLowerCase() };
}

// Phone validation
function validatePhone(phone: string): { valid: boolean; value?: string; error?: string } {
  if (phone.length > SECURITY_CONFIG.VALIDATION.MAX_PHONE_LENGTH) {
    return { valid: false, error: 'Phone number is too long' };
  }
  
  // Allow international format: +1-555-123-4567 or 555-123-4567
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
  
  if (!phoneRegex.test(cleanPhone)) {
    return { valid: false, error: 'Invalid phone number format' };
  }
  
  return { valid: true, value: cleanPhone };
}

// Country validation
function validateCountry(country: string): { valid: boolean; value?: string; error?: string } {
  if (!SECURITY_CONFIG.VALIDATION.ALLOWED_COUNTRIES.has(country)) {
    return { valid: false, error: 'Country not in allowed list' };
  }
  
  return { valid: true, value: country };
}

// Full name validation
function validateFullName(name: string): { valid: boolean; value?: string; error?: string } {
  if (name.length < 2) {
    return { valid: false, error: 'Full name is too short' };
  }
  
  // Prevent script injection
  if (name.includes('<script>') || name.includes('javascript:') || name.includes('data:')) {
    return { valid: false, error: 'Invalid name format' };
  }
  
  return { valid: true, value: name };
}

// Company validation
function validateCompany(company: string): { valid: boolean; value?: string; error?: string } {
  if (company.length < 2) {
    return { valid: false, error: 'Company name is too short' };
  }
  
  // Prevent script injection
  if (company.includes('<script>') || company.includes('javascript:') || company.includes('data:')) {
    return { valid: false, error: 'Invalid company name format' };
  }
  
  return { valid: true, value: company };
}

// CSRF token generation and validation
export function generateCSRFToken(): string {
  const crypto = require('crypto');
  return crypto.randomBytes(SECURITY_CONFIG.CSRF.TOKEN_LENGTH).toString('hex');
}

export function validateCSRFToken(token: string, storedToken: string): boolean {
  if (!token || !storedToken) {
    return false;
  }
  
  // Use timing-safe comparison to prevent timing attacks
  const crypto = require('crypto');
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(storedToken));
}

// Output encoding to prevent XSS
export function encodeOutput(input: string): string {
  if (typeof input !== 'string') {
    return String(input);
  }
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Security headers middleware
export function setSecurityHeaders(context: AzureFunctionContext, additionalHeaders: Record<string, string> = {}): void {
  const headers = {
    ...SECURITY_CONFIG.HEADERS,
    ...additionalHeaders
  };
  
  // Set security headers
  Object.entries(headers).forEach(([key, value]) => {
    context.res.headers = context.res.headers || {};
    context.res.headers[key] = value;
  });
}

// IP address extraction (handles proxy headers)
export function getClientIP(req: AzureFunctionRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  const realIP = req.headers['x-real-ip'];
  if (realIP) {
    return realIP;
  }
  
  // Fallback to connection remote address
  return req.headers['x-ms-client-ip'] || 'unknown';
}

// Log security events
export function logSecurityEvent(context: AzureFunctionContext, event: string, details: any): void {
  context.log.warn(`SECURITY EVENT: ${event}`, {
    timestamp: new Date().toISOString(),
    event,
    details,
    severity: 'WARNING'
  });
}

// Clean up rate limit store periodically (in production, use Redis TTL)
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitStore.entries()) {
    if (now > entry.resetTime) {
      rateLimitStore.delete(ip);
    }
  }
}, 60000); // Clean up every minute
