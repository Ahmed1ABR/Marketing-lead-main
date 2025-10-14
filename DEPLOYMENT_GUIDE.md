# 🚀 Deployment Guide - Azure App Service

## 🚨 **SECURITY ALERT**

**You posted FTP credentials publicly!** Please reset them immediately:

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to: **abrmarketing** App Service
3. **Deployment Center** → **FTPS credentials** → **Reset Publishing Profile**

---

## ✅ **Deployment Package Ready!**

Your deployment package is ready:
```
Location: abrmarketing-deployment.zip
Size: ~10-15 MB
Contents: .NET 9 app + React frontend
```

---

## 🎯 **Deployment Options (Choose One)**

### **Option 1: Azure Portal (Easiest)** ⭐ RECOMMENDED

**Steps:**

1. **Go to Azure Portal**
   - Visit: https://portal.azure.com
   - Find your App Service: `abrmarketing`

2. **Open Advanced Tools**
   - Click: **Development Tools** → **Advanced Tools** → **Go**
   - Or visit: `https://abrmarketing.scm.azurewebsites.net`

3. **Upload Zip**
   - Click: **Tools** → **Zip Push Deploy**
   - Drag and drop: `abrmarketing-deployment.zip`
   - Wait for deployment to complete (~2 minutes)

4. **Important: Extract from publish folder**
   - After upload, you need to move files from `publish/` to root
   - In Kudu Console, run:
   ```bash
   cd /home/site/wwwroot
   mv publish/* .
   rm -rf publish
   ```

---

### **Option 2: Using Azure CLI** (If you want to install it)

**Install Azure CLI first:**
```bash
# macOS
brew update && brew install azure-cli
```

**Then deploy:**
```bash
# Login to Azure
az login

# Deploy the zip
az webapp deployment source config-zip \
  --resource-group <your-resource-group> \
  --name abrmarketing \
  --src abrmarketing-deployment.zip
```

---

### **Option 3: Visual Studio Code** (If you have it)

1. **Install Azure Extension**
   - Open VS Code
   - Install: "Azure App Service" extension

2. **Deploy**
   - Right-click on `dotnet-version/publish/` folder
   - Select: **Deploy to Web App**
   - Choose: `abrmarketing`

---

## ⚙️ **After Deployment: Configure Mailchimp**

**IMPORTANT:** You need to set environment variables!

### **Option A: Azure Portal**

1. Go to: **abrmarketing** → **Configuration**
2. Click: **+ New application setting**
3. Add these settings:

   ```
   Name: Mailchimp__ApiKey
   Value: YOUR_MAILCHIMP_API_KEY_HERE

   Name: Mailchimp__ListId
Value: YOUR_ACTUAL_MAILCHIMP_LIST_ID

Name: Mailchimp__DataCenter
Value: us3

Name: ASPNETCORE_ENVIRONMENT
Value: Production
```

4. Click **Save** → **Continue**
5. App will restart automatically

### **Option B: Azure CLI**

```bash
az webapp config appsettings set \
  --resource-group <your-rg> \
  --name abrmarketing \
  --settings \
    Mailchimp__ApiKey="YOUR_MAILCHIMP_API_KEY" \
    Mailchimp__ListId="YOUR_LIST_ID" \
    Mailchimp__DataCenter="us3" \
    ASPNETCORE_ENVIRONMENT="Production"
```

---

## 🧪 **Testing Your Deployment**

### **1. Check if site is running:**
```
Visit: https://abrmarketing.azurewebsites.net
```

You should see your React app!

### **2. Test API Health:**
```
Visit: https://abrmarketing.azurewebsites.net/api/form/health
```

Should return:
```json
{"status":"Healthy","timestamp":"..."}
```

### **3. Test Forms:**
- Navigate to the demo form page
- Fill out and submit
- Check Mailchimp for new subscriber

---

## 📋 **Deployment Checklist**

Before going live:

- [ ] FTP credentials reset (security!)
- [ ] Deployment package uploaded
- [ ] Files extracted from publish/ folder
- [ ] Mailchimp List ID configured
- [ ] Environment variables set
- [ ] Health endpoint tested
- [ ] React app loads correctly
- [ ] All 3 forms tested
- [ ] Mailchimp receiving submissions
- [ ] SSL certificate active (should be automatic)

---

## 🔧 **Troubleshooting**

### **Site shows 404 or doesn't load:**
```bash
# Check if files are in correct location
# They should be in /home/site/wwwroot/
# NOT in /home/site/wwwroot/publish/
```

### **API returns 500 errors:**
```bash
# Check App Service logs:
# Azure Portal → abrmarketing → Log stream
```

### **Mailchimp errors:**
```bash
# Verify environment variables are set:
# Azure Portal → Configuration → Application settings
```

### **Forms return 400 errors:**
```bash
# This should be fixed with our camelCase changes
# If still happens, check browser console for details
```

---

## 📊 **What Gets Deployed**

Your deployment includes:

✅ **.NET 9 Backend**
- All API controllers
- Mailchimp service
- Form models
- Security middleware

✅ **React Frontend**
- All pages (Home, Demo, Free Plan)
- Built and optimized JavaScript
- All images and assets
- Routing configured

✅ **Configuration**
- appsettings.json
- Environment support
- CORS enabled
- Static file serving

---

## 🎯 **Post-Deployment**

### **Monitor Your App:**
1. **Application Insights** - Set up monitoring
2. **Log Stream** - Watch real-time logs
3. **Metrics** - Track performance

### **Custom Domain (Optional):**
1. Go to: **Custom domains**
2. Add your domain
3. Configure DNS
4. Add SSL certificate

### **Scaling (If needed):**
1. Go to: **Scale up (App Service plan)**
2. Choose appropriate tier
3. Configure auto-scaling if needed

---

## 🚀 **Quick Deploy Script**

If you want to automate this later, here's a script:

```bash
#!/bin/bash
# deploy.sh

echo "🚀 Building application..."
cd dotnet-version
dotnet publish -c Release -o ./publish

echo "📦 Creating deployment package..."
cd ..
zip -r abrmarketing-deployment.zip dotnet-version/publish/

echo "☁️  Deploying to Azure..."
az webapp deployment source config-zip \
  --resource-group YOUR_RG \
  --name abrmarketing \
  --src abrmarketing-deployment.zip

echo "✅ Deployment complete!"
echo "🌐 Visit: https://abrmarketing.azurewebsites.net"
```

---

## 📞 **Need Help?**

### **Common Issues:**

1. **"Site doesn't load"**
   → Check if files are in `/home/site/wwwroot/` not `/publish/`

2. **"Forms fail"**
   → Check Mailchimp List ID is set in environment variables

3. **"500 errors"**
   → Check Log Stream in Azure Portal

4. **"Can't upload zip"**
   → Try using Kudu console: https://abrmarketing.scm.azurewebsites.net

---

## ✅ **Your Deployment is Ready!**

**Current Status:**
- ✅ Application built
- ✅ Deployment package created
- ✅ Both frontend and backend included
- ✅ All fixes applied (camelCase JSON)

**Next Steps:**
1. Reset FTP credentials (security!)
2. Choose deployment method above
3. Configure Mailchimp settings
4. Test and go live!

---

**Deployment Package:** `abrmarketing-deployment.zip`  
**App Service:** `abrmarketing.azurewebsites.net`  
**Status:** ✅ Ready to deploy  
**Time to deploy:** ~10 minutes

