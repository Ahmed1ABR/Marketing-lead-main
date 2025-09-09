"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const node_fetch_1 = __importDefault(require("node-fetch"));
const tag_config_1 = require("./tag-config");
// Helper function to set CORS headers
function setCorsHeaders(context, status, body) {
    context.res = {
        status,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    };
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
// Helper function to prepare Mailchimp data for cybersecurity form
function prepareCybersecurityMailchimpData(formData, dc) {
    // Use the scoreapp_CISO tag for cybersecurity newsletter
    const tags = [tag_config_1.FORM_TAGS.CYBERSECURITY_NEWSLETTER]; // This will be 'scoreapp_CISO'
    return {
        email_address: formData.EMAIL,
        status: 'subscribed',
        merge_fields: {
            FNAME: formData.FNAME,
            LNAME: formData.LNAME,
            COMPANY: formData.COMPANY,
            JOBTITLE: formData.JOBTITLE,
            INDUSTRY: formData.INDUSTRY,
            CHALLENGES: formData.CHALLENGES
        },
        tags: tags
    };
}
// Helper function to prepare Mailchimp data for free plan form
function prepareFreePlanMailchimpData(formData, dc) {
    const productInterest = formData.softwareInterestFreePlan === '0'
        ? tag_config_1.PRODUCT_TAGS.EPM
        : tag_config_1.PRODUCT_TAGS.SRA;
    const dataLocation = tag_config_1.DATA_CENTER_TAGS[formData.datacenters] || 'Unknown';
    // Use the free_plan tag for free plan requests
    const tags = [tag_config_1.FORM_TAGS.FREE_PLAN_REQUEST]; // This will be 'free_plan'
    return {
        email_address: formData.email,
        status: 'subscribed',
        merge_fields: {
            FNAME: formData.fullName.split(' ')[0] || formData.fullName,
            LNAME: formData.fullName.split(' ').slice(1).join(' ') || '',
            COMPANY: formData.company,
            PHONE: formData.phone,
            CONTACT_TIME: formData.contactTime || '',
            PRODUCT_INTEREST: productInterest,
            DATA_LOCATION: dataLocation
        },
        tags: tags
    };
}
// Helper function to prepare Mailchimp data for demo request form
function prepareDemoMailchimpData(formData, dc) {
    // Use the demo tag for demo requests
    const tags = [tag_config_1.FORM_TAGS.DEMO_REQUEST]; // This will be 'demo'
    return {
        email_address: formData.email,
        status: 'subscribed',
        merge_fields: {
            FNAME: formData.fullName?.split(' ')[0] || formData.fullName || '',
            LNAME: formData.fullName?.split(' ').slice(1).join(' ') || '',
            COMPANY: formData.company || '',
            PHONE: formData.phone || '',
            PRODUCT_INTEREST: formData.productInterest || '',
            COMPANY_SIZE: formData.companySize || '',
            USE_CASE: formData.useCase || ''
        },
        tags: tags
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
// Main function handler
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
        // Validate environment variables
        const { apiKey, listId, dc } = validateEnvironmentVariables();
        // Parse the request body
        const formData = req.body;
        if (!formData) {
            throw new Error('No form data provided');
        }
        // Determine form type and prepare Mailchimp data
        let subscriberData;
        let formType;
        // Check form type based on available fields
        if ('softwareInterestFreePlan' in formData && 'datacenters' in formData) {
            // Free plan form
            const freePlanData = formData;
            subscriberData = prepareFreePlanMailchimpData(freePlanData, dc);
            formType = 'Free Plan Request';
        }
        else if ('FNAME' in formData && 'LNAME' in formData && 'topics' in formData) {
            // Cybersecurity newsletter form
            const cybersecurityData = formData;
            subscriberData = prepareCybersecurityMailchimpData(cybersecurityData, dc);
            formType = 'Cybersecurity Newsletter';
        }
        else if ('email' in formData && 'fullName' in formData && !('softwareInterestFreePlan' in formData)) {
            // Demo request form (or other contact forms)
            subscriberData = prepareDemoMailchimpData(formData, dc);
            formType = 'Demo Request';
        }
        else {
            throw new Error('Invalid form data format');
        }
        // Subscribe to Mailchimp
        const mailchimpResponse = await subscribeToMailchimp(subscriberData, apiKey, listId, dc);
        // Log successful subscription with tag information
        context.log.info(`Successfully processed ${formType} form submission`, {
            email: subscriberData.email_address,
            formType,
            tags: subscriberData.tags,
            mailchimpId: mailchimpResponse.id
        });
        // Return success response
        setCorsHeaders(context, 200, {
            success: true,
            message: `Successfully processed ${formType}`,
            data: {
                mailchimpId: mailchimpResponse.id,
                email: subscriberData.email_address,
                formType,
                tags: subscriberData.tags
            }
        });
    }
    catch (error) {
        // Log error
        context.log.error('Error processing form submission:', error);
        // Return error response
        setCorsHeaders(context, 500, {
            success: false,
            error: 'Failed to process form submission',
            message: error instanceof Error ? error.message : 'Unknown error occurred'
        });
    }
}
//# sourceMappingURL=submit-form.js.map