export interface BaseFormData {
    email: string;
    fullName: string;
    company: string;
    phone: string;
}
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
export interface FreePlanFormData extends BaseFormData {
    contactTime?: string;
    softwareInterestFreePlan: string;
    datacenters: string;
}
export interface MailchimpSubscriberData {
    email_address: string;
    status: 'subscribed' | 'unsubscribed' | 'cleaned' | 'pending';
    merge_fields: Record<string, string>;
    tags?: string[];
}
export interface ApiResponse {
    success: boolean;
    message: string;
    data?: any;
    error?: string;
}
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
export interface AzureFunctionRequest {
    method: string;
    body: any;
    headers: Record<string, string>;
}
//# sourceMappingURL=types.d.ts.map