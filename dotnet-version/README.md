# 🚀 Cybersecurity Landing Page - .NET Version

A modern, unified .NET application that combines a React frontend with a .NET Core Web API backend, all hosted on a single Azure App Service.

## 🎯 **What This Achieves**

### **Single Service Architecture**
- ✅ **One Azure App Service** instead of separate frontend + backend services
- ✅ **One deployment pipeline** instead of two
- ✅ **One set of logs** and monitoring
- ✅ **One security boundary** to manage
- ✅ **Reduced complexity** and operational overhead

### **Technology Stack**
- **Frontend**: React + TypeScript + Tailwind CSS (served as static files)
- **Backend**: .NET 9 Web API with controllers
- **Integration**: Mailchimp API for lead management
- **Hosting**: Single Azure App Service
- **Deployment**: Azure DevOps pipeline or PowerShell script

## 🏗️ **Architecture Overview**

```
┌─────────────────────────────────────────┐
│           Azure App Service             │
│  ┌─────────────────┐ ┌─────────────────┐│
│  │   wwwroot/       │ │   .NET API      ││
│  │   (React Build)  │ │   Controllers   ││
│  │   - index.html   │ │   - FormController││
│  │   - assets/      │ │   - MailchimpService││
│  │   - static/      │ │   - Models      ││
│  └─────────────────┘ └─────────────────┘│
└─────────────────────────────────────────┘
```

## 📁 **Project Structure**

```
dotnet-version/
├── Controllers/
│   └── FormController.cs          # API endpoints
├── Models/
│   └── FormModels.cs              # Data models and DTOs
├── Services/
│   ├── MailchimpService.cs        # Mailchimp integration
│   └── TagConfigurationService.cs # Tag management
├── wwwroot/                       # React build output
│   ├── index.html
│   ├── assets/
│   └── static/
├── Program.cs                     # Application startup
├── appsettings.json              # Configuration
└── CybersecurityLandingPage.csproj
```

## 🚀 **Quick Start**

### **1. Prerequisites**
- .NET 9 SDK
- Azure CLI
- Azure subscription
- Mailchimp API key and list ID

### **2. Local Development**
```bash
# Clone and navigate to the project
cd dotnet-version

# Restore packages
dotnet restore

# Build the application
dotnet build

# Run the application
dotnet run --urls "http://localhost:5000;https://localhost:7000"
```

### **3. Access the Application**
- **Frontend**: http://localhost:5000
- **API Documentation**: http://localhost:5000/swagger
- **Health Check**: http://localhost:5000/api/form/health

## 🔧 **Configuration**

### **Environment Variables**
```json
{
  "Mailchimp": {
    "ApiKey": "your-mailchimp-api-key",
    "ListId": "your-mailchimp-list-id",
    "DataCenter": "us3"
  }
}
```

### **API Endpoints**

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/form/submit` | POST | Cybersecurity newsletter form |
| `/api/form/free-plan-submit` | POST | Free plan request form |
| `/api/form/demo-submit` | POST | Demo request form |
| `/api/form/health` | GET | Health check |

## 📊 **Form Data Models**

### **Cybersecurity Form**
```csharp
{
  "FNAME": "John",
  "LNAME": "Doe", 
  "EMAIL": "john@example.com",
  "COMPANY": "Acme Corp",
  "JOBTITLE": "IT Manager",
  "INDUSTRY": "Technology",
  "CHALLENGES": "Privilege escalation",
  "topics": ["Ransomware Evolution"],
  "gdprConsent": true
}
```

### **Free Plan Form**
```csharp
{
  "email": "jane@example.com",
  "fullName": "Jane Smith",
  "company": "Tech Solutions",
  "phone": "+1234567890",
  "softwareInterestFreePlan": "0", // 0=EPM, 1=SRA
  "datacenters": "20", // US East
  "contactTime": "Morning"
}
```

## 🏷️ **Mailchimp Integration**

### **Smart Tagging System**
- **Cybersecurity Newsletter**: `scoreapp_CISO`
- **Free Plan Request**: `free_plan`
- **Demo Request**: `demo`

### **Automatic Field Mapping**
- Form data automatically mapped to Mailchimp merge fields
- Product interest tracking (EPM vs SRA)
- Geographic segmentation by data center
- Industry and company size categorization

## 🚀 **Deployment**

### **Option 1: PowerShell Script (Recommended)**
```powershell
.\deploy-dotnet-azure.ps1 `
  -ResourceGroupName "cybersecurity-rg" `
  -Location "eastus" `
  -AppServiceName "cybersecurity-app" `
  -MailchimpApiKey "your-api-key" `
  -MailchimpListId "your-list-id"
```

### **Option 2: Azure DevOps Pipeline**
1. Update `azure-deploy-dotnet.yml` with your Azure subscription
2. Push to main branch to trigger deployment
3. Pipeline will build and deploy automatically

### **Option 3: Manual Deployment**
```bash
# Build and publish
dotnet publish --configuration Release --output ./publish

# Deploy to Azure
az webapp deployment source config-zip \
  --resource-group your-rg \
  --name your-app \
  --src ./publish.zip
```

## 🔍 **Testing**

### **API Testing**
```bash
# Health check
curl https://your-app.azurewebsites.net/api/form/health

# Test cybersecurity form
curl -X POST https://your-app.azurewebsites.net/api/form/submit \
  -H "Content-Type: application/json" \
  -d '{"FNAME":"Test","LNAME":"User","EMAIL":"test@example.com","COMPANY":"Test Corp","JOBTITLE":"Manager","INDUSTRY":"Technology","CHALLENGES":"Security","topics":["Ransomware Evolution"],"gdprConsent":true}'
```

### **Frontend Testing**
1. Navigate to your application URL
2. Fill out the forms
3. Check Mailchimp for new subscribers
4. Verify tags are applied correctly

## 📈 **Benefits Over Previous Architecture**

| Aspect | Previous (Node.js + Functions) | Current (.NET) |
|--------|------------------------------|----------------|
| **Services** | 2 (App Service + Functions) | 1 (App Service) |
| **Deployments** | 2 separate pipelines | 1 unified pipeline |
| **Monitoring** | 2 sets of logs | 1 unified log |
| **Security** | 2 attack surfaces | 1 attack surface |
| **Cost** | Higher (2 services) | Lower (1 service) |
| **Complexity** | Higher | Lower |
| **Maintenance** | More overhead | Less overhead |

## 🛠️ **Development Workflow**

### **Frontend Changes**
1. Make changes in `react-version/src/`
2. Run `npm run build` in react-version
3. Copy `dist/*` to `dotnet-version/wwwroot/`
4. Test locally with `dotnet run`

### **Backend Changes**
1. Modify controllers, services, or models
2. Test locally with `dotnet run`
3. Deploy using PowerShell script or pipeline

## 🔒 **Security Features**

- **Input Validation**: Comprehensive model validation
- **CORS Configuration**: Proper cross-origin handling
- **HTTPS Enforcement**: Secure connections only
- **Environment Variables**: Sensitive data protection
- **Error Handling**: Secure error responses

## 📞 **Support**

### **Common Issues**
1. **Build Errors**: Ensure .NET 9 SDK is installed
2. **Mailchimp Errors**: Verify API key and list ID
3. **Deployment Issues**: Check Azure CLI login status
4. **CORS Errors**: Verify CORS configuration

### **Debug Commands**
```bash
# Check .NET version
dotnet --version

# Check Azure CLI
az version

# Test API locally
curl http://localhost:5000/api/form/health
```

## 🎉 **Summary**

This .NET version provides:
- **Simplified Architecture**: Single service instead of multiple
- **Reduced Complexity**: One deployment, one monitoring point
- **Cost Efficiency**: Lower Azure costs
- **Better Maintainability**: Unified codebase and deployment
- **Enterprise Ready**: Full .NET ecosystem support

The migration from Node.js/Azure Functions to .NET achieves your manager's goal of reducing infrastructure complexity while maintaining all functionality.

---

**Migration Status**: ✅ **COMPLETE**  
**Next Action**: Deploy to Azure and test end-to-end functionality
