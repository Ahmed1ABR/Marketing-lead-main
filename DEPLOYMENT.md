# 🚀 Quick Deployment Guide

## Prerequisites
- Azure subscription
- Azure CLI installed
- PowerShell (for Windows deployment script)
- Mailchimp API key and list ID

## Option 1: Automated Deployment (Recommended)

### 1. Run the PowerShell Script
```powershell
.\deploy-azure.ps1 -ResourceGroupName "cybersecurity-form-rg" -Location "eastus" -WebAppName "cybersecurity-form-app" -FunctionAppName "cybersecurity-form-api" -MailchimpApiKey "your-api-key" -MailchimpListId "your-list-id"
```

### 2. Wait for Completion
The script will automatically:
- Create all Azure resources
- Deploy frontend and API
- Configure environment variables
- Set up CORS

## Option 2: Manual Deployment

### 1. Create Azure Resources
```bash
# Create resource group
az group create --name cybersecurity-form-rg --location eastus

# Create App Service plan
az appservice plan create --name cybersecurity-form-plan --resource-group cybersecurity-form-rg --sku B1 --is-linux

# Create web app
az webapp create --name cybersecurity-form-app --resource-group cybersecurity-form-rg --plan cybersecurity-form-plan --runtime "NODE|18-lts"

# Create function app
az functionapp create --name cybersecurity-form-api --resource-group cybersecurity-form-rg --plan cybersecurity-form-plan --runtime node --functions-version 4
```

### 2. Configure Function App
```bash
# Set environment variables
az functionapp config appsettings set --resource-group cybersecurity-form-rg --name cybersecurity-form-api --settings MAILCHIMP_API_KEY="your-key" MAILCHIMP_LIST_ID="your-list-id"

# Enable CORS
az functionapp cors add --resource-group cybersecurity-form-rg --name cybersecurity-form-api --allowed-origins "*"
```

### 3. Deploy Applications
```bash
# Deploy frontend
cd cybersecurity-update-15MAY25-v2
zip -r ../frontend.zip .
az webapp deployment source config-zip --resource-group cybersecurity-form-rg --name cybersecurity-form-app --src ../frontend.zip

# Deploy API
cd ../api
zip -r ../api.zip .
az functionapp deployment source config-zip --resource-group cybersecurity-form-rg --name cybersecurity-form-api --src ../api.zip
```

## 🔗 URLs After Deployment

- **Frontend**: `https://cybersecurity-form-app.azurewebsites.net`
- **API**: `https://cybersecurity-form-api.azurewebsites.net`
- **Form Endpoint**: `https://cybersecurity-form-api.azurewebsites.net/api/submit-form`

## ✅ Verification Steps

1. **Test Frontend**: Visit the frontend URL and verify the page loads
2. **Test Form**: Fill out the form and submit
3. **Test API**: Use curl or Postman to test the API endpoint
4. **Check Mailchimp**: Verify new subscribers appear in your Mailchimp list

## 🚨 Troubleshooting

### Common Issues:
- **CORS Errors**: Ensure CORS is enabled in function app
- **Environment Variables**: Verify Mailchimp credentials are set
- **Deployment Failures**: Check Azure subscription status and permissions

### Debug Commands:
```bash
# Check function app logs
az functionapp logs tail --resource-group cybersecurity-form-rg --name cybersecurity-form-api

# Check web app logs
az webapp log tail --resource-group cybersecurity-form-rg --name cybersecurity-form-app
```

## 📞 Support
- Check the main README.md for detailed information
- Review Azure Functions documentation
- Contact the development team for assistance 