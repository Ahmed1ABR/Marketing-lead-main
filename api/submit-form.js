const fetch = require('node-fetch');

module.exports = async function (context, req) {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        context.res = {
            status: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: 'CORS preflight successful' })
        };
        return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        context.res = {
            status: 405,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ error: 'Method Not Allowed' })
        };
        return;
    }

    try {
        // Verify environment variables
        const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
        const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;

        if (!MAILCHIMP_API_KEY || !MAILCHIMP_LIST_ID) {
            context.log.error('Missing environment variables:', {
                hasApiKey: !!MAILCHIMP_API_KEY,
                hasListId: !!MAILCHIMP_LIST_ID
            });
            throw new Error('Missing required environment variables');
        }

        // Parse the request body
        const formData = req.body;
        
        // Extract datacenter from API key
        const MAILCHIMP_DC = MAILCHIMP_API_KEY.split('-')[1];
        
        // Prepare the data for Mailchimp
        const subscriberData = {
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
            tags: formData.topics ? formData.topics.split(',').map(topic => topic.trim()) : []
        };

        // Make request to Mailchimp API
        const response = await fetch(
            `https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Basic ${Buffer.from(`anystring:${MAILCHIMP_API_KEY}`).toString('base64')}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(subscriberData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || 'Failed to subscribe to Mailchimp');
        }

        // Return success response with CORS headers
        context.res = {
            status: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Successfully subscribed to the newsletter',
                data: data
            })
        };

    } catch (error) {
        context.log.error('Error:', error);

        // Return error response with CORS headers
        context.res = {
            status: 500,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                error: 'Failed to process subscription',
                message: error.message
            })
        };
    }
}; 