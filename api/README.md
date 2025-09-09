# Cybersecurity Form API - TypeScript Backend

A modern, type-safe Azure Functions backend for handling cybersecurity form submissions, free plan requests, and demo requests, with full Mailchimp integration and **OWASP-compliant security**.

## 🚀 Features

- **TypeScript Backend** - Full type safety and modern ES2020 features
- **Triple Form Support** - Handles cybersecurity newsletter, free plan requests, and demo requests
- **Mailchimp Integration** - Automatic subscriber management and tagging
- **OWASP Security** - Industry-standard security practices and protection
- **Rate Limiting** - Protection against abuse and DDoS attacks
- **Input Validation** - Comprehensive validation and sanitization
- **CSRF Protection** - Cross-site request forgery prevention
- **Security Headers** - Modern security headers for XSS and injection protection
- **CORS Support** - Cross-origin request handling for frontend integration
- **Error Handling** - Comprehensive error handling and logging
- **Security Monitoring** - Real-time security event logging and monitoring

## 🛡️ Security Features (OWASP Top 10 Compliance)

### **A01:2021 – Broken Access Control**
- ✅ **Rate Limiting**: 100 requests per 15-minute window, 20 burst requests per second
- ✅ **IP-based Restrictions**: Configurable IP whitelisting and geoblocking
- ✅ **CORS Configuration**: Strict origin validation and method restrictions

### **A02:2021 – Cryptographic Failures**
- ✅ **HTTPS Enforcement**: TLS 1.2+ required, HTTP redirects disabled
- ✅ **Secure Headers**: HSTS, CSP, and other security headers
- ✅ **Secrets Management**: Azure Key Vault integration for sensitive data

### **A03:2021 – Injection**
- ✅ **Input Validation**: Comprehensive field validation and sanitization
- ✅ **XSS Prevention**: Output encoding and Content Security Policy
- ✅ **SQL Injection Protection**: Parameterized queries and input filtering

### **A04:2021 – Insecure Design**
- ✅ **Security by Design**: Security-first architecture and implementation
- ✅ **Threat Modeling**: Built-in protection against common attack vectors
- ✅ **Secure Defaults**: All security features enabled by default

### **A05:2021 – Security Misconfiguration**
- ✅ **Environment Variables**: Secure configuration management
- ✅ **Security Headers**: Comprehensive security header implementation
- ✅ **CORS Security**: Strict CORS policy with configurable origins

### **A06:2021 – Vulnerable Components**
- ✅ **Dependency Scanning**: Regular security updates and vulnerability scanning
- ✅ **TypeScript**: Type-safe development reduces runtime vulnerabilities
- ✅ **Modern Dependencies**: Latest stable versions with security patches

### **A07:2021 – Authentication Failures**
- ✅ **API Key Security**: Secure storage in Azure Key Vault
- ✅ **Request Validation**: Comprehensive request validation and sanitization
- ✅ **Rate Limiting**: Protection against brute force attacks

### **A08:2021 – Software and Data Integrity**
- ✅ **Input Sanitization**: All user inputs are validated and sanitized
- ✅ **Output Encoding**: XSS prevention through proper output encoding
- ✅ **Data Validation**: Strict validation of all form data

### **A09:2021 – Security Logging Failures**
- ✅ **Security Event Logging**: Comprehensive logging of security events
- ✅ **Audit Trail**: Complete audit trail for all form submissions
- ✅ **Monitoring Integration**: Azure Monitor and Application Insights

### **A10:2021 – Server-Side Request Forgery**
- ✅ **Origin Validation**: Strict validation of request origins
- ✅ **CORS Protection**: Comprehensive CORS policy implementation
- ✅ **Request Validation**: Validation of all incoming requests

## 🏗️ Architecture

### API Endpoints

1. **`/api/submit-form`** - Original cybersecurity newsletter form
2. **`/api/free-plan-submit`** - Free plan request form
3. **`/api/demo-submit`** - Demo request form

### Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React)                        │
├─────────────────────────────────────────────────────────────┤
│                    Azure WAF                               │
│              (OWASP 3.2 Rules + Custom)                   │
├─────────────────────────────────────────────────────────────┤
│                    Azure Functions                          │
│              (Rate Limiting + Validation)                  │
├─────────────────────────────────────────────────────────────┤
│                    Security Module                          │
│           (Input Sanitization + CSRF + Headers)            │
├─────────────────────────────────────────────────────────────┤
│                    Mailchimp API                            │
│              (Secure API Communication)                     │
└─────────────────────────────────────────────────────────────┘
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 14+ 
- Azure Functions Core Tools
- Mailchimp Account with API Key
- Azure Subscription (for WAF and monitoring)

### 1. Install Dependencies
```bash
npm install
```

### 2. Build TypeScript
```bash
npm run build
```

### 3. Environment Variables
Create a `.env` file or set Azure Function App Settings:

```bash
# Mailchimp Configuration
MAILCHIMP_API_KEY=your-mailchimp-api-key-here
MAILCHIMP_LIST_ID=your-mailchimp-audience-id-here

# Security Configuration
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
ENABLE_RATE_LIMITING=true
ENABLE_CSRF_PROTECTION=true
ENABLE_SECURITY_LOGGING=true
```

### 4. Deploy Security Features
```bash
# Deploy WAF and security configurations
./deploy-security.ps1 -SubscriptionId "your-sub-id" -ResourceGroup "your-rg" -FunctionAppName "your-app"
```

### 5. Start Development Server
```bash
npm start
```

## 📊 Mailchimp Integration

### Automatic Field Mapping
The API automatically maps form fields to Mailchimp merge fields with security validation:

#### Free Plan Form Mapping
- `fullName` → `FNAME` + `LNAME` (split automatically, sanitized)
- `company` → `COMPANY` (validated and sanitized)
- `phone` → `PHONE` (formatted and validated)
- `contactTime` → `CONTACT_TIME` (optional, sanitized)
- `softwareInterestFreePlan` → `PRODUCT_INTEREST` (enum validation)
- `datacenters` → `DATA_LOCATION` (enum validation)

#### Demo Form Mapping
- `fullName` → `FNAME` + `LNAME` (split automatically, sanitized)
- `companyName` → `COMPANY` (validated and sanitized)
- `phone` → `PHONE` (formatted and validated)
- `country` → `COUNTRY` (whitelist validation)
- `workEmail` → `EMAIL` (email validation and sanitization)
- `products` → `PRODUCT_INTEREST` (array validation)

#### Automatic Tagging
- **"Free Plan Request"** (for free plan submissions)
- **"Demo Request"** (for demo submissions)
- Product interest tags (EPM, SRA)
- Data location tags (for free plan)

### Data Location Mapping
- `20` → US East (Virginia)
- `30` → UK (London)
- `10` → EU West (Netherlands)
- `40` → EU Central (Germany)
- `60` → Asia (Singapore)

## 🔧 Development

### Project Structure
```
api/
├── src/
│   ├── types.ts                    # TypeScript type definitions
│   ├── security.ts                 # 🛡️ Security module (OWASP compliance)
│   ├── submit-form.ts              # Main form handler
│   ├── free-plan-submit.ts         # Free plan form handler
│   └── demo-submit.ts              # Demo form handler
├── dist/                           # Compiled JavaScript
├── free-plan-submit/               # Azure Function config
├── demo-submit/                    # Azure Function config
├── security.config.json            # Security configuration
├── azure-waf-policy.json          # WAF policy configuration
├── deploy-security.ps1             # Security deployment script
├── package.json
├── tsconfig.json
└── README.md
```

### Available Scripts
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch mode compilation
- `npm start` - Build and start Azure Functions

### TypeScript Configuration
- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: Enabled
- **Source Maps**: Enabled
- **Declaration Files**: Generated

## 🌐 Frontend Integration

### Free Plan Form Submission
```typescript
const response = await fetch('/api/free-plan-submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fullName: 'John Doe',
    company: 'Acme Corp',
    email: 'john@acme.com',
    phone: '+1234567890',
    contactTime: 'Morning',
    softwareInterestFreePlan: '0', // 0=EPM, 1=SRA
    datacenters: '20' // US East
  }),
});
```

### Demo Form Submission
```typescript
const response = await fetch('/api/demo-submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fullName: 'John Doe',
    companyName: 'Acme Corp',
    country: 'United States',
    phone: '+1234567890',
    workEmail: 'john@acme.com',
    products: ['epm', 'sra'] // Array of selected products
  }),
});
```

### Response Format
```typescript
interface ApiResponse {
  success: boolean;
  message: string;
  data?: {
    mailchimpId: string;
    email: string;
    formType: string;
    productInterest?: string;
    dataLocation?: string;
    company?: string;
    country?: string;
    products?: string[];
  };
  error?: string;
}
```

## 🚨 Error Handling

### Common Errors
- **Missing Environment Variables** - Check MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID
- **Invalid Form Data** - Ensure all required fields are provided and valid
- **Rate Limit Exceeded** - Too many requests from the same IP
- **Mailchimp API Errors** - Verify API key and list ID are correct
- **Validation Errors** - Check input format and content
- **Network Issues** - Check connectivity and CORS settings

### Error Response Format
```json
{
  "success": false,
  "error": "Error category",
  "message": "Detailed error description",
  "data": {
    "errors": ["Field validation errors"]
  }
}
```

## 🔒 Security Features

### Input Validation & Sanitization
- **Field Length Limits**: Maximum string lengths enforced
- **Format Validation**: Email, phone, and country format validation
- **Content Sanitization**: Script injection prevention
- **Whitelist Validation**: Country and product value validation

### Rate Limiting
- **Window-based**: 100 requests per 15-minute window
- **Burst Protection**: 20 requests per second maximum
- **IP-based**: Per-client IP address tracking
- **Configurable**: Easily adjustable limits

### Security Headers
- **X-Content-Type-Options**: nosniff
- **X-Frame-Options**: DENY
- **X-XSS-Protection**: 1; mode=block
- **Referrer-Policy**: strict-origin-when-cross-origin
- **Permissions-Policy**: Restrict device access
- **Strict-Transport-Security**: HSTS enforcement

### CORS Security
- **Origin Validation**: Configurable allowed origins
- **Method Restrictions**: POST and OPTIONS only
- **Header Restrictions**: Limited allowed headers
- **Preflight Caching**: 24-hour preflight cache

## 📈 Monitoring & Logging

### Azure Functions Logging
- Form submission success/failure
- Mailchimp API responses
- Security event logging
- Rate limit violations
- Validation errors
- Performance metrics

### Security Monitoring
- **Azure Security Center**: Real-time security monitoring
- **Application Insights**: Performance and error tracking
- **Log Analytics**: Centralized log management
- **WAF Monitoring**: Attack detection and prevention

### Mailchimp Analytics
- Subscriber growth tracking
- Form conversion rates
- Geographic distribution
- Product interest analysis
- Demo vs Free Plan request analysis

## 🚀 Deployment

### Azure Functions Deployment
1. Build the project: `npm run build`
2. Deploy to Azure Function App
3. Set environment variables in Azure
4. Deploy security features: `./deploy-security.ps1`
5. Test endpoints and security features

### Environment Variables in Azure
- Go to Function App → Configuration
- Add Application Settings:
  - `MAILCHIMP_API_KEY`
  - `MAILCHIMP_LIST_ID`
  - `ALLOWED_ORIGINS`
  - `ENABLE_RATE_LIMITING`
  - `ENABLE_CSRF_PROTECTION`

### WAF Deployment
1. Deploy WAF policy: `az network application-gateway waf-policy create`
2. Configure custom rules for rate limiting
3. Enable OWASP 3.2 rule set
4. Configure monitoring and alerting

## 🤝 Support

### Troubleshooting
1. Check Azure Function logs
2. Verify environment variables
3. Test Mailchimp API connectivity
4. Review CORS configuration
5. Check WAF policy configuration
6. Monitor rate limiting and security events

### Development Tips
- Use `npm run build:watch` during development
- Check TypeScript compilation errors
- Test with Postman or similar tools
- Monitor Azure Function execution logs
- Test security features with penetration testing tools
- Review security event logs regularly

### Security Testing
- **OWASP ZAP**: Automated security testing
- **Burp Suite**: Manual security testing
- **Nmap**: Port and service scanning
- **SQLMap**: SQL injection testing
- **XSS Hunter**: Cross-site scripting testing

---

**Built with ❤️ using TypeScript, Azure Functions, and OWASP security best practices**
