# Security Deployment Script for Marketing Form API
# This script deploys WAF policies, security configurations, and monitoring

param(
    [Parameter(Mandatory=$true)]
    [string]$SubscriptionId,
    
    [Parameter(Mandatory=$true)]
    [string]$ResourceGroup,
    
    [Parameter(Mandatory=$true)]
    [string]$FunctionAppName,
    
    [Parameter(Mandatory=$false)]
    [string]$Location = "East US"
)

Write-Host "🚀 Starting Security Deployment..." -ForegroundColor Green

# Login to Azure
Write-Host "📋 Logging into Azure..." -ForegroundColor Yellow
az login
if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to login to Azure"
    exit 1
}

# Set subscription
Write-Host "📋 Setting subscription..." -ForegroundColor Yellow
az account set --subscription $SubscriptionId
if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to set subscription"
    exit 1
}

# Create WAF Policy
Write-Host "🛡️ Creating WAF Policy..." -ForegroundColor Yellow
$wafPolicyName = "marketing-form-waf-policy"
az network application-gateway waf-policy create `
    --name $wafPolicyName `
    --resource-group $ResourceGroup `
    --location $Location `
    --type OWASP `
    --version 3.2 `
    --file-upload-limit 100 `
    --max-request-body-size 128

if ($LASTEXITCODE -ne 0) {
    Write-Warning "Failed to create WAF policy, continuing..."
}

# Enable Application Insights for monitoring
Write-Host "📊 Enabling Application Insights..." -ForegroundColor Yellow
$appInsightsName = "$FunctionAppName-insights"
az monitor app-insights component create `
    --app $appInsightsName `
    --location $Location `
    --resource-group $ResourceGroup `
    --application-type web

if ($LASTEXITCODE -eq 0) {
    $connectionString = az monitor app-insights component show `
        --app $appInsightsName `
        --resource-group $ResourceGroup `
        --query "connectionString" `
        --output tsv
    
    Write-Host "✅ Application Insights created with connection string: $connectionString" -ForegroundColor Green
} else {
    Write-Warning "Failed to create Application Insights, continuing..."
}

# Enable Azure Security Center
Write-Host "🔒 Enabling Azure Security Center..." -ForegroundColor Yellow
az security auto-provisioning-setting update `
    --auto-provision "On"

# Configure Function App security settings
Write-Host "🔧 Configuring Function App security..." -ForegroundColor Yellow

# Set security environment variables
$securitySettings = @{
    "ENABLE_RATE_LIMITING" = "true"
    "ENABLE_CSRF_PROTECTION" = "true"
    "ENABLE_SECURITY_LOGGING" = "true"
    "ALLOWED_ORIGINS" = "https://yourdomain.com,https://www.yourdomain.com"
}

foreach ($setting in $securitySettings.GetEnumerator()) {
    az functionapp config appsettings set `
        --name $FunctionAppName `
        --resource-group $ResourceGroup `
        --settings "$($setting.Key)=$($setting.Value)"
}

# Enable HTTPS only
Write-Host "🔒 Enabling HTTPS only..." -ForegroundColor Yellow
az functionapp update `
    --name $FunctionAppName `
    --resource-group $ResourceGroup `
    --https-only true

# Configure CORS
Write-Host "🌐 Configuring CORS..." -ForegroundColor Yellow
az functionapp cors add `
    --name $FunctionAppName `
    --resource-group $ResourceGroup `
    --allowed-origins "https://yourdomain.com" "https://www.yourdomain.com"

# Enable managed identity for secure access
Write-Host "🆔 Enabling managed identity..." -ForegroundColor Yellow
az functionapp identity assign `
    --name $FunctionAppName `
    --resource-group $ResourceGroup

# Create Key Vault for secrets (if it doesn't exist)
Write-Host "🗝️ Creating Key Vault for secrets..." -ForegroundColor Yellow
$keyVaultName = "$FunctionAppName-kv"
az keyvault create `
    --name $keyVaultName `
    --resource-group $ResourceGroup `
    --location $Location `
    --enable-soft-delete true `
    --enable-purge-protection true

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Key Vault created: $keyVaultName" -ForegroundColor Green
    
    # Store Mailchimp credentials in Key Vault
    Write-Host "🔐 Storing Mailchimp credentials in Key Vault..." -ForegroundColor Yellow
    az keyvault secret set `
        --vault-name $keyVaultName `
        --name "MailchimpApiKey" `
        --value "your-mailchimp-api-key-here"
    
    az keyvault secret set `
        --vault-name $keyVaultName `
        --name "MailchimpListId" `
        --value "your-mailchimp-list-id-here"
    
    # Grant Function App access to Key Vault
    $functionAppPrincipalId = az functionapp identity show `
        --name $FunctionAppName `
        --resource-group $ResourceGroup `
        --query "principalId" `
        --output tsv
    
    az keyvault set-policy `
        --name $keyVaultName `
        --object-id $functionAppPrincipalId `
        --secret-permissions get list
} else {
    Write-Warning "Failed to create Key Vault, continuing..."
}

# Deploy security monitoring
Write-Host "📊 Deploying security monitoring..." -ForegroundColor Yellow

# Create Log Analytics workspace
$workspaceName = "$FunctionAppName-logs"
az monitor log-analytics workspace create `
    --resource-group $ResourceGroup `
    --workspace-name $workspaceName `
    --location $Location

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Log Analytics workspace created: $workspaceName" -ForegroundColor Green
} else {
    Write-Warning "Failed to create Log Analytics workspace, continuing..."
}

# Enable diagnostic settings
Write-Host "🔍 Enabling diagnostic settings..." -ForegroundColor Yellow
az monitor diagnostic-settings create `
    --name "function-app-diagnostics" `
    --resource-group $ResourceGroup `
    --resource "/subscriptions/$SubscriptionId/resourceGroups/$ResourceGroup/providers/Microsoft.Web/sites/$FunctionAppName" `
    --logs '[{"category": "FunctionAppLogs", "enabled": true}, {"category": "FunctionAppAuditLogs", "enabled": true}]' `
    --metrics '[{"category": "AllMetrics", "enabled": true}]'

Write-Host "🎉 Security deployment completed!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Update your domain in ALLOWED_ORIGINS environment variable" -ForegroundColor White
Write-Host "2. Add your Mailchimp API credentials to Key Vault" -ForegroundColor White
Write-Host "3. Configure your custom domain and SSL certificate" -ForegroundColor White
Write-Host "4. Test the security features with penetration testing tools" -ForegroundColor White
Write-Host "5. Monitor security events in Azure Security Center" -ForegroundColor White
