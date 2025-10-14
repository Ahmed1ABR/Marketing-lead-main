# 🔒 Security Guide - Handling Secrets

## ⚠️ **IMPORTANT: Never Commit Secrets to Git!**

This guide shows you how to properly handle API keys, passwords, and other sensitive data.

---

## 🚨 **What NOT to Commit**

Never commit these to GitHub:
- ❌ API keys (Mailchimp, Azure, etc.)
- ❌ Passwords and credentials
- ❌ Connection strings
- ❌ FTP/FTPS credentials
- ❌ `appsettings.json` with real values
- ❌ `appsettings.Development.json` with real values
- ❌ Any `.env` files with secrets

---

## ✅ **What We've Fixed**

### **1. Updated .gitignore**
Your `.gitignore` now excludes:
```
# .NET Configuration files with secrets
appsettings.json
appsettings.Development.json
appsettings.Production.json

# Build artifacts
bin/
obj/
publish/

# Deployment packages
*.zip
```

### **2. Removed from Git Tracking**
We've removed these files from git (but kept them locally):
- `dotnet-version/appsettings.json`
- `dotnet-version/appsettings.Development.json`

### **3. Created Example Files**
We've created:
- `dotnet-version/appsettings.EXAMPLE.json` - Template without secrets

---

## 🔧 **How to Use Secrets Properly**

### **For Local Development:**

1. **Copy the example file:**
   ```bash
   cd dotnet-version
   cp appsettings.EXAMPLE.json appsettings.json
   ```

2. **Add your real secrets:**
   Edit `appsettings.json` and replace placeholders:
   ```json
   {
     "Mailchimp": {
       "ApiKey": "YOUR_ACTUAL_API_KEY",
       "ListId": "YOUR_ACTUAL_LIST_ID"
     }
   }
   ```

3. **Never commit this file!**
   It's already in `.gitignore`

### **For Azure Deployment:**

Use **Environment Variables** instead of files:

**Azure Portal Method:**
1. Go to Azure Portal → Your App Service
2. Configuration → Application settings
3. Add:
   ```
   Mailchimp__ApiKey = your-actual-key
   Mailchimp__ListId = your-actual-list-id
   Mailchimp__DataCenter = us3
   ```

These override `appsettings.json` values!

---

## 📝 **How to Commit Safely**

### **Before Every Commit:**

```bash
# 1. Check what you're about to commit
git status
git diff

# 2. Make sure no secrets are visible
grep -r "apikey\|password\|secret" . --exclude-dir=.git --exclude-dir=node_modules

# 3. Check appsettings files aren't staged
git status | grep appsettings

# 4. Only then commit
git add .
git commit -m "Your commit message"
git push
```

### **Safe Commit Checklist:**
- [ ] `.gitignore` is updated
- [ ] No `appsettings.json` files staged
- [ ] No `.env` files staged
- [ ] No API keys in code
- [ ] No passwords in code
- [ ] Example files don't contain real secrets

---

## 🧹 **Cleaning Up Git History**

If you've already committed secrets, you need to remove them from history:

### **Option 1: BFG Repo-Cleaner (Recommended)**

```bash
# 1. Install BFG
brew install bfg

# 2. Create a file with secrets to remove
echo "your-old-api-key-here" > secrets.txt
echo "your-old-password-here" >> secrets.txt

# 3. Clean the repository
bfg --replace-text secrets.txt

# 4. Force push (CAREFUL!)
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push --force
```

### **Option 2: git filter-branch**

```bash
# Remove specific file from history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch dotnet-version/appsettings.json" \
  --prune-empty --tag-name-filter cat -- --all

# Force push
git push --force
```

⚠️ **WARNING**: Force pushing rewrites history. Coordinate with your team first!

---

## 🔑 **Using Azure Key Vault (Advanced)**

For production, consider Azure Key Vault:

### **1. Create Key Vault**
```bash
az keyvault create \
  --name "abrmarketing-keyvault" \
  --resource-group "your-rg" \
  --location "eastus"
```

### **2. Add Secrets**
```bash
az keyvault secret set \
  --vault-name "abrmarketing-keyvault" \
  --name "MailchimpApiKey" \
  --value "your-api-key"
```

### **3. Reference in App Service**
```json
{
  "Mailchimp": {
    "ApiKey": "@Microsoft.KeyVault(SecretUri=https://abrmarketing-keyvault.vault.azure.net/secrets/MailchimpApiKey/)"
  }
}
```

---

## 🛡️ **Best Practices**

### **Development:**
1. ✅ Use `appsettings.EXAMPLE.json` as template
2. ✅ Copy to `appsettings.json` and add real values
3. ✅ Never commit `appsettings.json`
4. ✅ Use different API keys for dev/prod

### **Production:**
1. ✅ Use Azure App Service environment variables
2. ✅ Consider Azure Key Vault for sensitive data
3. ✅ Rotate keys regularly
4. ✅ Monitor for exposed secrets

### **Git Commits:**
1. ✅ Review `git diff` before committing
2. ✅ Use `.gitignore` properly
3. ✅ Scan for secrets before pushing
4. ✅ Use pre-commit hooks

---

## 🔍 **Checking for Exposed Secrets**

### **Scan Your Repository:**

```bash
# Check for common secret patterns
git grep -E "(apikey|api_key|password|secret|token)" -- '*.json' '*.js' '*.ts'

# Check git history  
git log -p -S "your-api-key-pattern" --all

# Use automated tools
npm install -g secretlint
secretlint "**/*"
```

### **Check GitHub:**

If you've already pushed to GitHub:
1. Immediately rotate the exposed keys
2. Remove from history (see above)
3. Force push the cleaned history
4. Check if GitHub detected it (Security tab)

---

## 📋 **Emergency Response**

If you've exposed secrets:

### **Immediate Actions:**

1. **Rotate the Secret:**
   - Mailchimp: Generate new API key
   - Azure: Reset credentials
   - FTP: Reset passwords

2. **Remove from Git:**
   ```bash
   # Remove from current files
   git rm --cached file-with-secret.json
   git commit -m "Remove sensitive data"
   
   # Clean history (see above)
   bfg --replace-text secrets.txt
   
   # Force push
   git push --force
   ```

3. **Update Applications:**
   - Update Azure environment variables
   - Redeploy with new keys
   - Test that everything works

4. **Monitor:**
   - Check for unauthorized API usage
   - Review logs for suspicious activity
   - Enable alerts

---

## ✅ **Your Repository is Now Secure**

We've:
- ✅ Updated `.gitignore`
- ✅ Removed secrets from git tracking
- ✅ Created example files
- ✅ Documented proper practices

**Next time you commit:**
1. Use `appsettings.EXAMPLE.json` as template
2. Keep real secrets in local `appsettings.json` (gitignored)
3. Use Azure environment variables for production
4. Review `git diff` before every commit

---

## 📞 **Resources**

- [Git Secrets](https://github.com/awslabs/git-secrets) - Prevent secrets in git
- [BFG Repo-Cleaner](https://rtyley.github.io/bfg-repo-cleaner/) - Clean git history
- [Azure Key Vault Docs](https://docs.microsoft.com/azure/key-vault/)
- [GitHub Secret Scanning](https://docs.github.com/code-security/secret-scanning)

---

**Remember:** It's much easier to never commit secrets than to clean them up later! 🔒

