# ⚡ Quick Deployment Instructions

## 🚨 **FIRST: Security Issue!**

**Reset your FTP credentials NOW:**
1. Azure Portal → abrmarketing → Deployment Center → Reset Publishing Profile

(You posted them publicly - they're compromised!)

---

## 🚀 **Deploy in 5 Minutes**

### **Step 1: Open Kudu Console**
Visit: `https://abrmarketing.scm.azurewebsites.net/ZipDeployUI`

### **Step 2: Upload**
Drag and drop: `abrmarketing-deployment.zip` (16 MB)

### **Step 3: Wait**
Deployment takes ~2 minutes. You'll see progress.

### **Step 4: Configure Mailchimp**
Azure Portal → abrmarketing → Configuration → Application Settings

Add these:
```
Mailchimp__ApiKey = YOUR_MAILCHIMP_API_KEY
Mailchimp__ListId = YOUR_MAILCHIMP_LIST_ID
Mailchimp__DataCenter = us3
```

### **Step 5: Test**
Visit: `https://abrmarketing.azurewebsites.net`

Done! 🎉

---

## ✅ **What's Included**

- ✅ .NET 9 Backend (all 3 APIs)
- ✅ React Frontend (all pages)
- ✅ Fixed forms (camelCase JSON)
- ✅ Security (OWASP compliant)
- ✅ Mailchimp integration

---

## 📍 **Deployment Package Location**

```
/Users/ahmedzahidakhundzada/Downloads/Marketing-lead-main/abrmarketing-deployment.zip
```

**Size:** 16 MB  
**Ready:** Yes ✅

---

## 🔗 **Important Links**

- **Your App:** https://abrmarketing.azurewebsites.net
- **Kudu (Deploy):** https://abrmarketing.scm.azurewebsites.net/ZipDeployUI
- **Azure Portal:** https://portal.azure.com
- **Mailchimp:** https://mailchimp.com

---

## ⚠️ **Remember**

1. ❌ Don't use FTPS (use Kudu instead)
2. ❌ Don't share credentials publicly
3. ✅ Reset FTP credentials after deployment
4. ✅ Add Mailchimp List ID before testing forms

---

**Full details:** See `DEPLOYMENT_GUIDE.md`

