import fetch from 'node-fetch';
import { 
  FreePlanFormData, 
  MailchimpSubscriberData, 
  AzureFunctionContext, 
  AzureFunctionRequest,
  ApiResponse 
} from './types';
import { 
  setSecurityHeaders, 
  checkRateLimit, 
  getClientIP, 
  validateAndSanitizeInput,
  logSecurityEvent,
  encodeOutput
} from './security';

// Helper function to set CORS headers with security
function setCorsHeaders(context: AzureFunctionContext, status: number, body: ApiResponse): void {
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
  setSecurityHeaders(context);
}

// Helper function to handle CORS preflight
function handleCorsPreflight(context: AzureFunctionContext): void {
  setCorsHeaders(context, 200, { 
    success: true, 
    message: 'CORS preflight successful' 
  });
}

// Helper function to validate environment variables
function validateEnvironmentVariables(): { apiKey: string; listId: string; dc: string } {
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
function validateFreePlanFormData(formData: any): { valid: boolean; data?: FreePlanFormData; errors?: string[] } {
  const errors: string[] = [];
  const validatedData: any = {};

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
    const validation = validateAndSanitizeInput(formData[field.key], field.type);
    if (!validation.valid) {
      errors.push(`${field.name}: ${validation.error}`);
    } else {
      validatedData[field.key] = validation.value;
    }
  }

  // Validate optional contact time
  if (formData.contactTime) {
    const contactTimeValidation = validateAndSanitizeInput(formData.contactTime, 'default');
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

  return { valid: true, data: validatedData as FreePlanFormData };
}

// Helper function to prepare Mailchimp data for free plan form
function prepareFreePlanMailchimpData(formData: FreePlanFormData): MailchimpSubscriberData {
  const productInterest = formData.softwareInterestFreePlan === '0' 
    ? 'Endpoint Privilege Management (EPM)' 
    : 'Secure Remote Access';

  const dataLocationMap: Record<string, string> = {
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
async function subscribeToMailchimp(
  subscriberData: MailchimpSubscriberData, 
  apiKey: string, 
  listId: string, 
  dc: string
): Promise<any> {
  const response = await fetch(
    `https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(subscriberData)
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `Mailchimp API error: ${response.status}`);
  }

  return data;
}

// Main function handler for free plan submissions
export default async function (context: AzureFunctionContext, req: AzureFunctionRequest): Promise<void> {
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
    const clientIP = getClientIP(req);
    const rateLimitCheck = checkRateLimit(clientIP);
    
    if (!rateLimitCheck.allowed) {
      logSecurityEvent(context, 'RATE_LIMIT_EXCEEDED', { ip: clientIP, retryAfter: rateLimitCheck.retryAfter });
      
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
      logSecurityEvent(context, 'MISSING_REQUEST_BODY', { ip: clientIP });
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
      logSecurityEvent(context, 'INVALID_FORM_DATA', { 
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

    const validatedFormData = validation.data!;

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
      message: encodeOutput('Free plan request submitted successfully! We\'ll be in touch soon.'),
      data: {
        mailchimpId: mailchimpResponse.id,
        email: encodeOutput(subscriberData.email_address),
        formType: 'Free Plan Request',
        productInterest: encodeOutput(subscriberData.merge_fields.PRODUCT_INTEREST),
        dataLocation: encodeOutput(subscriberData.merge_fields.DATA_LOCATION)
      }
    });

  } catch (error) {
    // Log error
    context.log.error('Error processing free plan form submission:', error);

    // Return error response
    setCorsHeaders(context, 500, {
      success: false,
      error: 'Failed to process free plan request',
      message: error instanceof Error ? encodeOutput(error.message) : 'Unknown error occurred'
    });
  }
}
