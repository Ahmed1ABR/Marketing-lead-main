# Azure Deployment Script for Cybersecurity Landing Page (.NET Version)
# This script automates the deployment to a single Azure App Service

param(
    [Parameter(Mandatory=$true)]
    [string]$ResourceGroupName,
    
    [Parameter(Mandatory=$true)]
    [string]$Location,
    
    [Parameter(Mandatory=$true)]
    [string]$AppServiceName,
    
    [Parameter(Mandatory=$true)]
    [string]$MailchimpApiKey,
    
    [Parameter(Mandatory=$true)]
    [string]$MailchimpListId,
    
    [string]$AppServicePlanName = "cybersecurity-dotnet-plan",
    [string]$Sku = "B1"
)

Write-Host "🚀 Starting Azure deployment for Cybersecurity Landing Page (.NET Version)..." -ForegroundColor Green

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

# Create Web App for .NET
Write-Host "🌐 Creating web app: $AppServiceName" -ForegroundColor Blue
az webapp create --name $AppServiceName --resource-group $ResourceGroupName --plan $AppServicePlanName --runtime "DOTNET|9.0"

# Configure App Settings
Write-Host "⚙️ Configuring app settings..." -ForegroundColor Blue
az webapp config appsettings set --resource-group $ResourceGroupName --name $AppServiceName --settings `
    MAILCHIMP_API_KEY=$MailchimpApiKey `
    MAILCHIMP_LIST_ID=$MailchimpListId `
    ASPNETCORE_ENVIRONMENT="Production"

# Build and Deploy .NET Application
Write-Host "📤 Building and deploying .NET application..." -ForegroundColor Blue
$dotnetPath = "dotnet-version"
if (Test-Path $dotnetPath) {
    # Build the application
    Set-Location $dotnetPath
    dotnet publish --configuration Release --output ./publish
    
    # Create deployment package
    $deployZip = "../dotnet-deploy.zip"
    if (Test-Path $deployZip) { Remove-Item $deployZip -Force }
    
    try {
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        [System.IO.Compression.ZipFile]::CreateFromDirectory("./publish", $deployZip)
    } catch {
        Write-Host "⚠️ PowerShell zip creation failed, using external zip tool..." -ForegroundColor Yellow
        if (Get-Command "7z" -ErrorAction SilentlyContinue) {
            7z a -tzip $deployZip "./publish/*"
        } else {
            Write-Error "❌ No zip tool available. Please install 7-Zip or manually create dotnet-deploy.zip"
            exit 1
        }
    }
    
    # Deploy to web app
    Set-Location ..
    az webapp deployment source config-zip --resource-group $ResourceGroupName --name $AppServiceName --src $deployZip
    Write-Host "✅ .NET application deployed successfully!" -ForegroundColor Green
    
    # Clean up
    Set-Location $dotnetPath
    Remove-Item -Recurse -Force "./publish" -ErrorAction SilentlyContinue
    Set-Location ..
    Remove-Item $deployZip -Force -ErrorAction SilentlyContinue
} else {
    Write-Error "❌ .NET project directory not found: $dotnetPath"
    exit 1
}

# Get URL
$webAppUrl = "https://$AppServiceName.azurewebsites.net"

Write-Host "🎉 Deployment completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Application URL: $webAppUrl" -ForegroundColor Cyan
Write-Host "🔗 API Endpoints:" -ForegroundColor Cyan
Write-Host "  - Health Check: $webAppUrl/api/form/health" -ForegroundColor White
Write-Host "  - Cybersecurity Form: $webAppUrl/api/form/submit" -ForegroundColor White
Write-Host "  - Free Plan Form: $webAppUrl/api/form/free-plan-submit" -ForegroundColor White
Write-Host "  - Demo Form: $webAppUrl/api/form/demo-submit" -ForegroundColor White
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Test the application at: $webAppUrl" -ForegroundColor White
Write-Host "2. Test the API endpoints with curl or Postman" -ForegroundColor White
Write-Host "3. Configure custom domain if needed" -ForegroundColor White
Write-Host "4. Set up monitoring and logging" -ForegroundColor White
Write-Host "5. Update Mailchimp List ID in app settings" -ForegroundColor White

Write-Host ""
Write-Host "🧹 Deployment files cleaned up" -ForegroundColor Green
