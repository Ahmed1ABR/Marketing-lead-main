# 🚀 Quick Start Guide

## ✅ **Your Forms Are Fixed!**

The 400 Bad Request errors have been resolved. Here's what you need to do to get everything working:

---

## 📝 **One-Minute Setup**

### **Step 1: Get Your Mailchimp List ID**

1. Go to [mailchimp.com](https://mailchimp.com) and log in
2. Click **Audience** → **All contacts**
3. Go to **Settings** → **Audience name and defaults**
4. Copy the **Audience ID** (looks like: `abc123def4`)

### **Step 2: Update Configuration**

Edit this file: `dotnet-version/appsettings.json`

```json
{
  "Mailchimp": {
    "ApiKey": "YOUR_MAILCHIMP_API_KEY",
    "ListId": "PASTE_YOUR_LIST_ID_HERE",  // ← Replace this!
    "DataCenter": "us3"
  }
}
```

### **Step 3: Test Locally**

```bash
cd dotnet-version
dotnet run --urls "http://localhost:5000"
```

Open your browser to: `http://localhost:5000`

Fill out and submit any form - it should work! ✅

---

## 🌐 **Deploy to Azure**

### **Option 1: PowerShell (Automated)**

```powershell
.\deploy-dotnet-azure.ps1 `
  -ResourceGroupName "my-cybersecurity-rg" `
  -Location "eastus" `
  -AppServiceName "my-app-name" `
  -MailchimpApiKey "YOUR_MAILCHIMP_API_KEY" `
  -MailchimpListId "YOUR_LIST_ID"
```

### **Option 2: Manual Deploy**

```bash
cd dotnet-version
dotnet publish -c Release -o ./publish
zip -r deploy.zip ./publish/*
az webapp deployment source config-zip \
  --resource-group your-rg \
  --name your-app \
  --src deploy.zip
```

---

## 🧪 **Test Your Forms**

### **Via Browser:**
1. Go to `http://localhost:5000`
2. Navigate to any form page
3. Fill out and submit
4. Check Mailchimp for the new subscriber

### **Via Command Line:**

**Demo Form:**
```bash
curl -X POST http://localhost:5000/api/form/demo-submit \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "companyName": "Test Corp",
    "country": "United States",
    "phone": "+1234567890",
    "workEmail": "test@example.com",
    "products": ["epm"]
  }'
```

**Free Plan Form:**
```bash
curl -X POST http://localhost:5000/api/form/free-plan-submit \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "fullName": "Test User",
    "company": "Test Corp",
    "phone": "+1234567890",
    "softwareInterestFreePlan": "0",
    "datacenters": "20"
  }'
```

**Success Response:**
```json
{
  "success": true,
  "message": "Successfully processed Demo Request",
  "data": { ... }
}
```

---

## 🔧 **What Was Fixed**

✅ JSON serialization (camelCase support)  
✅ DemoFormData model field names  
✅ Product array handling  
✅ Country field addition  
✅ Mailchimp integration updates  

See [FORM_FIX_SUMMARY.md](./FORM_FIX_SUMMARY.md) for technical details.

---

## 📞 **Troubleshooting**

### **"Resource not found" error**
→ Mailchimp List ID is still placeholder. Update `appsettings.json`

### **"Invalid email" error**
→ Check that email format is valid

### **Build errors**
→ Run `dotnet clean && dotnet build`

### **CORS errors in browser**
→ CORS is already configured to allow all origins

---

## 🎯 **That's It!**

Your cybersecurity marketing platform is ready to collect leads! 🎉

**What's Working:**
- ✅ Demo request form
- ✅ Free plan request form
- ✅ Cybersecurity newsletter form
- ✅ Smart Mailchimp tagging
- ✅ OWASP security compliance
- ✅ React frontend + .NET API

**Just need:**
- ⚠️ Mailchimp List ID configuration (2 minutes)

