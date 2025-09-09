# Azure Deployment Script for Cybersecurity Marketing Landing Page
# This script automates the deployment to Azure App Service and Functions

param(
    [Parameter(Mandatory=$true)]
    [string]$ResourceGroupName,
    
    [Parameter(Mandatory=$true)]
    [string]$Location,
    
    [Parameter(Mandatory=$true)]
    [string]$WebAppName,
    
    [Parameter(Mandatory=$true)]
    [string]$FunctionAppName,
    
    [Parameter(Mandatory=$true)]
    [string]$MailchimpApiKey,
    
    [Parameter(Mandatory=$true)]
    [string]$MailchimpListId,
    
    [string]$AppServicePlanName = "cybersecurity-form-plan",
    [string]$Sku = "B1"
)

Write-Host "🚀 Starting Azure deployment for Cybersecurity Marketing Landing Page..." -ForegroundColor Green

# Check if Azure CLI is installed
try {
    $azVersion = az version --output json | ConvertFrom-Json
    Write-Host "✅ Azure CLI found: $($azVersion.'azure-cli')" -ForegroundColor Green
} catch {
    Write-Error "❌ Azure CLI not found. Please install Azure CLI first: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli"
    exit 1
}

# Check if logged into Azure
try {
    $account = az account show --output json | ConvertFrom-Json
    Write-Host "✅ Logged into Azure as: $($account.user.name)" -ForegroundColor Green
} catch {
    Write-Host "🔐 Please log into Azure..." -ForegroundColor Yellow
    az login
}

# Create Resource Group
Write-Host "📦 Creating resource group: $ResourceGroupName" -ForegroundColor Blue
az group create --name $ResourceGroupName --location $Location

# Create App Service Plan
Write-Host "📋 Creating App Service plan: $AppServicePlanName" -ForegroundColor Blue
az appservice plan create --name $AppServicePlanName --resource-group $ResourceGroupName --sku $Sku --is-linux

# Create Web App for Frontend
Write-Host "🌐 Creating web app: $WebAppName" -ForegroundColor Blue
az webapp create --name $WebAppName --resource-group $ResourceGroupName --plan $AppServicePlanName --runtime "NODE|18-lts"

# Create Function App for API
Write-Host "⚡ Creating function app: $FunctionAppName" -ForegroundColor Blue
az functionapp create --name $FunctionAppName --resource-group $ResourceGroupName --plan $AppServicePlanName --runtime node --functions-version 4

# Configure Function App settings
Write-Host "⚙️ Configuring function app settings..." -ForegroundColor Blue
az functionapp config appsettings set --resource-group $ResourceGroupName --name $FunctionAppName --settings `
    MAILCHIMP_API_KEY=$MailchimpApiKey `
    MAILCHIMP_LIST_ID=$MailchimpListId `
    FUNCTIONS_WORKER_RUNTIME="node" `
    WEBSITE_NODE_DEFAULT_VERSION="~18"

# Enable CORS for Function App
Write-Host "🔓 Configuring CORS for function app..." -ForegroundColor Blue
az functionapp cors add --resource-group $ResourceGroupName --name $FunctionAppName --allowed-origins "*"

# Deploy Frontend
Write-Host "📤 Deploying frontend..." -ForegroundColor Blue
$frontendPath = "cybersecurity-update-15MAY25-v2"
if (Test-Path $frontendPath) {
    # Create deployment package
    $frontendZip = "frontend-deploy.zip"
    if (Test-Path $frontendZip) { Remove-Item $frontendZip -Force }
    
    # Use PowerShell to create zip (requires .NET Framework)
    try {
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        [System.IO.Compression.ZipFile]::CreateFromDirectory($frontendPath, $frontendZip)
    } catch {
        Write-Host "⚠️ PowerShell zip creation failed, using external zip tool..." -ForegroundColor Yellow
        # Fallback to external zip tool
        if (Get-Command "7z" -ErrorAction SilentlyContinue) {
            7z a -tzip $frontendZip "$frontendPath\*"
        } else {
            Write-Error "❌ No zip tool available. Please install 7-Zip or manually create frontend-deploy.zip"
            exit 1
        }
    }
    
    # Deploy to web app
    az webapp deployment source config-zip --resource-group $ResourceGroupName --name $WebAppName --src $frontendZip
    Write-Host "✅ Frontend deployed successfully!" -ForegroundColor Green
} else {
    Write-Error "❌ Frontend directory not found: $frontendPath"
    exit 1
}

# Deploy API
Write-Host "📤 Deploying API..." -ForegroundColor Blue
$apiPath = "api"
if (Test-Path $apiPath) {
    # Create deployment package
    $apiZip = "api-deploy.zip"
    if (Test-Path $apiZip) { Remove-Item $apiZip -Force }
    
    try {
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        [System.IO.Compression.ZipFile]::CreateFromDirectory($apiPath, $apiZip)
    } catch {
        if (Get-Command "7z" -ErrorAction SilentlyContinue) {
            7z a -tzip $apiZip "$apiPath\*"
        } else {
            Write-Error "❌ No zip tool available. Please install 7-Zip or manually create api-deploy.zip"
            exit 1
        }
    }
    
    # Deploy to function app
    az functionapp deployment source config-zip --resource-group $ResourceGroupName --name $FunctionAppName --src $apiZip
    Write-Host "✅ API deployed successfully!" -ForegroundColor Green
} else {
    Write-Error "❌ API directory not found: $apiPath"
    exit 1
}

# Get URLs
$webAppUrl = "https://$WebAppName.azurewebsites.net"
$functionAppUrl = "https://$FunctionAppName.azurewebsites.net"

Write-Host "🎉 Deployment completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend URL: $webAppUrl" -ForegroundColor Cyan
Write-Host "⚡ API URL: $functionAppUrl" -ForegroundColor Cyan
Write-Host "🔗 API Endpoint: $functionAppUrl/api/submit-form" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Test the frontend at: $webAppUrl" -ForegroundColor White
Write-Host "2. Test the API endpoint: $functionAppUrl/api/submit-form" -ForegroundColor White
Write-Host "3. Configure custom domain if needed" -ForegroundColor White
Write-Host "4. Set up monitoring and logging" -ForegroundColor White

# Clean up deployment files
if (Test-Path "frontend-deploy.zip") { Remove-Item "frontend-deploy.zip" -Force }
if (Test-Path "api-deploy.zip") { Remove-Item "api-deploy.zip" -Force }

Write-Host ""
Write-Host "🧹 Deployment files cleaned up" -ForegroundColor Green 