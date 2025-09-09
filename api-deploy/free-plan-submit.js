"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const node_fetch_1 = __importDefault(require("node-fetch"));
const security_1 = require("./security");
// Helper function to set CORS headers with security
function setCorsHeaders(context, status, body) {
    context.res = {
        status,
        headers: {
            'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || '*',
            'Access-Control-Allow-Headers': 'Content-Type, X-CSRF-Token',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Max-Age': '86400', // 24 hours
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    };
    // Set security headers
    (0, security_1.setSecurityHeaders)(context);
}
// Helper function to handle CORS preflight
function handleCorsPreflight(context) {
    setCorsHeaders(context, 200, {
        success: true,
        message: 'CORS preflight successful'
    });
}
// Helper function to validate environment variables
function validateEnvironmentVariables() {
    const apiKey = process.env.MAILCHIMP_API_KEY;
    const listId = process.env.MAILCHIMP_LIST_ID;
    if (!apiKey || !listId) {
        throw new Error('Missing required environment variables: MAILCHIMP_API_KEY and/or MAILCHIMP_LIST_ID');
    }
    const dc = apiKey.split('-')[1];
    if (!dc) {
        throw new Error('Invalid Mailchimp API key format');
    }
    return { apiKey, listId, dc };
}
// Helper function to validate and sanitize free plan form data
function validateFreePlanFormData(formData) {
    const errors = [];
    const validatedData = {};
    // Validate and sanitize each field
    const fields = [
        { key: 'fullName', name: 'Full Name', type: 'fullname' },
        { key: 'company', name: 'Company', type: 'company' },
        { key: 'email', name: 'Email', type: 'email' },
        { key: 'phone', name: 'Phone', type: 'phone' },
        { key: 'softwareInterestFreePlan', name: 'Product Interest', type: 'default' },
        { key: 'datacenters', name: 'Data Location', type: 'default' }
    ];
    for (const field of fields) {
        const validation = (0, security_1.validateAndSanitizeInput)(formData[field.key], field.type);
        if (!validation.valid) {
            errors.push(`${field.name}: ${validation.error}`);
        }
        else {
            validatedData[field.key] = validation.value;
        }
    }
    // Validate optional contact time
    if (formData.contactTime) {
        const contactTimeValidation = (0, security_1.validateAndSanitizeInput)(formData.contactTime, 'default');
        if (contactTimeValidation.valid) {
            validatedData.contactTime = contactTimeValidation.value;
        }
    }
    // Validate product interest values
    const validProductValues = ['0', '1'];
    if (!validProductValues.includes(validatedData.softwareInterestFreePlan)) {
        errors.push('Product Interest: Invalid value');
    }
    // Validate datacenter values
    const validDatacenterValues = ['20', '30', '10', '40', '60'];
    if (!validDatacenterValues.includes(validatedData.datacenters)) {
        errors.push('Data Location: Invalid value');
    }
    if (errors.length > 0) {
        return { valid: false, errors };
    }
    return { valid: true, data: validatedData };
}
// Helper function to prepare Mailchimp data for free plan form
function prepareFreePlanMailchimpData(formData) {
    const productInterest = formData.softwareInterestFreePlan === '0'
        ? 'Endpoint Privilege Management (EPM)'
        : 'Secure Remote Access';
    const dataLocationMap = {
        '20': 'US East (Virginia)',
        '30': 'UK (London)',
        '10': 'EU West (Netherlands)',
        '40': 'EU Central (Germany)',
        '60': 'Asia (Singapore)'
    };
    const dataLocation = dataLocationMap[formData.datacenters] || 'Unknown';
    // Split full name into first and last name
    const nameParts = formData.fullName.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    return {
        email_address: formData.email,
        status: 'subscribed',
        merge_fields: {
            FNAME: firstName,
            LNAME: lastName,
            COMPANY: formData.company,
            PHONE: formData.phone,
            CONTACT_TIME: formData.contactTime || '',
            PRODUCT_INTEREST: productInterest,
            DATA_LOCATION: dataLocation
        },
        tags: ['Free Plan Request', productInterest, dataLocation]
    };
}
// Helper function to subscribe to Mailchimp
async function subscribeToMailchimp(subscriberData, apiKey, listId, dc) {
    const response = await (0, node_fetch_1.default)(`https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`, {
        method: 'POST',
        headers: {
            'Authorization': `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(subscriberData)
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.detail || `Mailchimp API error: ${response.status}`);
    }
    return data;
}
// Main function handler for free plan submissions
async function default_1(context, req) {
    try {
        // Handle CORS preflight requests
        if (req.method === 'OPTIONS') {
            handleCorsPreflight(context);
            return;
        }
        // Only allow POST requests
        if (req.method !== 'POST') {
            setCorsHeaders(context, 405, {
                success: false,
                error: 'Method Not Allowed',
                message: 'Only POST requests are allowed'
            });
            return;
        }
        // Rate limiting check
        const clientIP = (0, security_1.getClientIP)(req);
        const rateLimitCheck = (0, security_1.checkRateLimit)(clientIP);
        if (!rateLimitCheck.allowed) {
            (0, security_1.logSecurityEvent)(context, 'RATE_LIMIT_EXCEEDED', { ip: clientIP, retryAfter: rateLimitCheck.retryAfter });
            setCorsHeaders(context, 429, {
                success: false,
                error: 'Too Many Requests',
                message: `Rate limit exceeded. Please try again in ${Math.ceil((rateLimitCheck.retryAfter || 0) / 1000)} seconds.`
            });
            return;
        }
        // Validate environment variables
        const { apiKey, listId, dc } = validateEnvironmentVariables();
        // Parse and validate the request body
        const formData = req.body;
        if (!formData) {
            (0, security_1.logSecurityEvent)(context, 'MISSING_REQUEST_BODY', { ip: clientIP });
            setCorsHeaders(context, 400, {
                success: false,
                error: 'Bad Request',
                message: 'No form data provided'
            });
            return;
        }
        // Validate form data
        const validation = validateFreePlanFormData(formData);
        if (!validation.valid) {
            (0, security_1.logSecurityEvent)(context, 'INVALID_FORM_DATA', {
                ip: clientIP,
                errors: validation.errors,
                formData: Object.keys(formData)
            });
            setCorsHeaders(context, 400, {
                success: false,
                error: 'Validation Failed',
                message: 'Form validation failed',
                data: { errors: validation.errors }
            });
            return;
        }
        const validatedFormData = validation.data;
        // Prepare Mailchimp data
        const subscriberData = prepareFreePlanMailchimpData(validatedFormData);
        // Subscribe to Mailchimp
        const mailchimpResponse = await subscribeToMailchimp(subscriberData, apiKey, listId, dc);
        // Log successful submission
        context.log.info('Successfully processed Free Plan form submission', {
            email: subscriberData.email_address,
            company: validatedFormData.company,
            productInterest: subscriberData.merge_fields.PRODUCT_INTEREST,
            dataLocation: subscriberData.merge_fields.DATA_LOCATION,
            mailchimpId: mailchimpResponse.id,
            ip: clientIP
        });
        // Return success response with encoded output
        setCorsHeaders(context, 200, {
            success: true,
            message: (0, security_1.encodeOutput)('Free plan request submitted successfully! We\'ll be in touch soon.'),
            data: {
                mailchimpId: mailchimpResponse.id,
                email: (0, security_1.encodeOutput)(subscriberData.email_address),
                formType: 'Free Plan Request',
                productInterest: (0, security_1.encodeOutput)(subscriberData.merge_fields.PRODUCT_INTEREST),
                dataLocation: (0, security_1.encodeOutput)(subscriberData.merge_fields.DATA_LOCATION)
            }
        });
    }
    catch (error) {
        // Log error
        context.log.error('Error processing free plan form submission:', error);
        // Return error response
        setCorsHeaders(context, 500, {
            success: false,
            error: 'Failed to process free plan request',
            message: error instanceof Error ? (0, security_1.encodeOutput)(error.message) : 'Unknown error occurred'
        });
    }
}
//# sourceMappingURL=free-plan-submit.js.map