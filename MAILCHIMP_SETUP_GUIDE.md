# 🚀 Mailchimp Integration Setup Guide

## ✅ **What's Been Implemented**

Your Mailchimp integration is now fully configured with:
- ✅ **API Key**: Get from Mailchimp (format: `xxxxxxxx-us3`)
- ✅ **Smart Tagging System**: Different tags for each form type
- ✅ **Form-Specific Organization**: Leads automatically categorized
- ✅ **Product Interest Tracking**: EPM vs SRA interest tracking
- ✅ **Geographic Segmentation**: Data center location tracking

## 📋 **Next Steps - Get Your Mailchimp List ID**

### **Step 1: Find Your Mailchimp List ID**

1. **Log into Mailchimp**: Go to [mailchimp.com](https://mailchimp.com)
2. **Navigate to Audience**: Click "Audience" → "All contacts"
3. **Go to Settings**: Click "Settings" → "Audience name and defaults"
4. **Copy the Audience ID**: You'll see something like `abc123def4` (this is your List ID)

### **Step 2: Update Environment Variables**

Once you have your List ID, update these files:

#### **For Local Development** (`api/local.settings.json`):
```json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "MAILCHIMP_API_KEY": "YOUR_MAILCHIMP_API_KEY",
    "MAILCHIMP_LIST_ID": "YOUR_ACTUAL_LIST_ID_HERE"
  }
}
```

#### **For Azure Deployment** (Environment Variables):
```bash
MAILCHIMP_API_KEY=YOUR_MAILCHIMP_API_KEY
MAILCHIMP_LIST_ID=YOUR_ACTUAL_LIST_ID_HERE
```

## 🏷️ **Tag System Overview**

### **Form-Specific Tags**

| Form Type | Tags Applied |
|-----------|--------------|
| **Cybersecurity Newsletter** | `scoreapp_CISO` |
| **Free Plan Request** | `free_plan` |
| **Demo Request** | `demo` |

### **Your Mailchimp Tags**
- `scoreapp_CISO` - For cybersecurity newsletter subscribers
- `free_plan` - For free plan requests
- `demo` - For demo requests and general contact forms

**Note**: The system now uses your exact Mailchimp tag names for proper categorization.

## 🔧 **Customizing Tags**

### **Edit Tag Configuration** (`api/src/tag-config.ts`)

You can easily customize tags by editing the configuration file:

```typescript
export const FORM_TAGS = {
  CYBERSECURITY_NEWSLETTER: 'Cybersecurity Newsletter',
  FREE_PLAN_REQUEST: 'Free Plan Request',
  DEMO_REQUEST: 'Demo Request',
  // Add your custom form types here
  WEBINAR_REGISTRATION: 'Webinar Registration',
  WHITEPAPER_DOWNLOAD: 'Whitepaper Download'
};

export const PRODUCT_TAGS = {
  EPM: 'Endpoint Privilege Management (EPM)',
  SRA: 'Secure Remote Access',
  // Add more products here
  CLOUD_SECURITY: 'Cloud Security',
  IDENTITY_MANAGEMENT: 'Identity Management'
};
```

## 🚀 **Testing the Integration**

### **Local Testing**

1. **Start the API locally**:
   ```bash
   cd api
   npm install
   npm run start
   ```

2. **Test with curl**:
   ```bash
   # Test Cybersecurity Newsletter form
   curl -X POST http://localhost:7071/api/submit-form \
     -H "Content-Type: application/json" \
     -d '{
       "FNAME": "John",
       "LNAME": "Doe",
       "EMAIL": "john.doe@example.com",
       "COMPANY": "Test Corp",
       "JOBTITLE": "IT Manager",
       "INDUSTRY": "Technology",
       "CHALLENGES": "Privilege escalation",
       "topics": ["Ransomware Evolution", "Zero-Day Exploits"],
       "gdprConsent": true
     }'

   # Test Free Plan form
   curl -X POST http://localhost:7071/api/submit-form \
     -H "Content-Type: application/json" \
     -d '{
       "email": "jane.smith@example.com",
       "fullName": "Jane Smith",
       "company": "Tech Solutions",
       "phone": "+1234567890",
       "softwareInterestFreePlan": "0",
       "datacenters": "20",
       "contactTime": "Morning"
     }'
   ```

### **Production Testing**

1. **Deploy to Azure** (if not already deployed)
2. **Test the live endpoint**:
   ```bash
   curl -X POST https://your-function-app.azurewebsites.net/api/submit-form \
     -H "Content-Type: application/json" \
     -d '{"FNAME":"Test","LNAME":"User","EMAIL":"test@example.com","COMPANY":"Test Corp","JOBTITLE":"Manager","INDUSTRY":"Technology","CHALLENGES":"Security","topics":["Ransomware Evolution"],"gdprConsent":true}'
   ```

## 📊 **Mailchimp Automation Setup**

### **Recommended Automation Workflows**

1. **Welcome Series** (Tag: `scoreapp_CISO`)
   - Day 1: Welcome email with cybersecurity insights
   - Day 3: Industry-specific threat report
   - Day 7: Product introduction

2. **Free Plan Onboarding** (Tag: `free_plan`)
   - Immediate: Access credentials
   - Day 1: Getting started guide
   - Day 3: Best practices
   - Day 7: Support contact

3. **Demo Follow-up** (Tag: `demo`)
   - Immediate: Demo confirmation
   - Day 1: Pre-demo questionnaire
   - Day 2: Demo reminder
   - Day 3: Post-demo feedback

### **Setting Up Automations**

1. **In Mailchimp**: Go to "Automation" → "Create automation"
2. **Choose trigger**: "Subscriber added to list"
3. **Add conditions**: Filter by tags (e.g., "Cybersecurity Newsletter")
4. **Design emails**: Create your email sequence
5. **Activate**: Turn on the automation

## 🔍 **Monitoring & Analytics**

### **Track Form Performance**

- **Form Conversion Rates**: Monitor which forms generate the most leads
- **Tag Distribution**: See which products/industries are most popular
- **Geographic Insights**: Understand your global reach
- **Lead Quality**: Track engagement by tag groups

### **Mailchimp Reports**

- **Audience Growth**: Monitor subscriber growth by tag
- **Campaign Performance**: Track email engagement by segment
- **Geographic Data**: See where your leads are located
- **Industry Distribution**: Understand your market segments

## 🛠️ **Troubleshooting**

### **Common Issues**

1. **"Invalid API Key" Error**
   - Verify the API key is correct: `YOUR_MAILCHIMP_API_KEY`
   - Check that the key has proper permissions

2. **"List ID Not Found" Error**
   - Verify your List ID in Mailchimp
   - Ensure the List ID is for the correct audience

3. **"CORS Error" in Browser**
   - Check that CORS is enabled in Azure Functions
   - Verify the frontend URL is allowed

4. **"Rate Limit Exceeded" Error**
   - Mailchimp has rate limits (10 requests per second)
   - Implement retry logic if needed

### **Debug Commands**

```bash
# Check Azure Function logs
az functionapp logs tail --resource-group your-rg --name your-function-app

# Test API key validity
curl -X GET "https://us3.api.mailchimp.com/3.0/ping" \
  -H "Authorization: Basic $(echo -n 'anystring:YOUR_MAILCHIMP_API_KEY' | base64)"
```

## 📞 **Support**

If you encounter any issues:
1. Check the troubleshooting section above
2. Review Azure Function logs
3. Verify Mailchimp API key permissions
4. Test with the provided curl commands

---

**Your Mailchimp integration is ready! Just add your List ID and you'll be collecting leads with smart tagging. 🎉**
