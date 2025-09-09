import { AzureFunctionContext, AzureFunctionRequest } from './types';
export declare const SECURITY_CONFIG: {
    RATE_LIMIT: {
        WINDOW_MS: number;
        MAX_REQUESTS: number;
        BURST_LIMIT: number;
    };
    CSRF: {
        TOKEN_LENGTH: number;
        EXPIRY_MS: number;
    };
    VALIDATION: {
        MAX_STRING_LENGTH: number;
        MAX_EMAIL_LENGTH: number;
        MAX_PHONE_LENGTH: number;
        ALLOWED_COUNTRIES: Set<string>;
    };
    HEADERS: {
        'X-Content-Type-Options': string;
        'X-Frame-Options': string;
        'X-XSS-Protection': string;
        'Referrer-Policy': string;
        'Permissions-Policy': string;
        'Strict-Transport-Security': string;
    };
};
export declare function checkRateLimit(ip: string): {
    allowed: boolean;
    retryAfter?: number;
};
export declare function validateAndSanitizeInput(input: any, fieldName: string): {
    valid: boolean;
    value?: any;
    error?: string;
};
export declare function generateCSRFToken(): string;
export declare function validateCSRFToken(token: string, storedToken: string): boolean;
export declare function encodeOutput(input: string): string;
export declare function setSecurityHeaders(context: AzureFunctionContext, additionalHeaders?: Record<string, string>): void;
export declare function getClientIP(req: AzureFunctionRequest): string;
export declare function logSecurityEvent(context: AzureFunctionContext, event: string, details: any): void;
//# sourceMappingURL=security.d.ts.map