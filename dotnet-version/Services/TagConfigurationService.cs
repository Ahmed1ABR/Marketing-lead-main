using CybersecurityLandingPage.Models;

namespace CybersecurityLandingPage.Services
{
    public static class TagConfiguration
    {
        // Form-specific tags
        public static class FormTags
        {
            public const string CYBERSECURITY_NEWSLETTER = "scoreapp_CISO";
            public const string FREE_PLAN_REQUEST = "free_plan";
            public const string DEMO_REQUEST = "demo";
            public const string CONTACT_FORM = "demo";
        }

        // Product-specific tags
        public static class ProductTags
        {
            public const string EPM = "Endpoint Privilege Management (EPM)";
            public const string SRA = "Secure Remote Access";
            public const string CLOUD_SECURITY = "Cloud Security";
            public const string IDENTITY_MANAGEMENT = "Identity Management";
        }

        // Data center location tags
        public static readonly Dictionary<string, string> DataCenterTags = new()
        {
            { "20", "US East (Virginia)" },
            { "30", "UK (London)" },
            { "10", "EU West (Netherlands)" },
            { "40", "EU Central (Germany)" },
            { "60", "Asia (Singapore)" },
            { "50", "Australia (Sydney)" },
            { "70", "Canada (Toronto)" }
        };

        // Industry-specific tags
        public static readonly Dictionary<string, string> IndustryTags = new()
        {
            { "healthcare", "Healthcare" },
            { "finance", "Finance" },
            { "technology", "Technology" },
            { "manufacturing", "Manufacturing" },
            { "retail", "Retail" },
            { "education", "Education" },
            { "government", "Government" },
            { "other", "Other" }
        };

        // Company size tags
        public static readonly Dictionary<string, string> CompanySizeTags = new()
        {
            { "1-10", "1-10 employees" },
            { "11-50", "11-50 employees" },
            { "51-200", "51-200 employees" },
            { "201-500", "201-500 employees" },
            { "501-1000", "501-1000 employees" },
            { "1000+", "1000+ employees" }
        };

        // Tag prefixes for better organization
        public static class TagPrefixes
        {
            public const string INDUSTRY = "Industry:";
            public const string COMPANY_SIZE = "Company Size:";
            public const string PRODUCT = "Product:";
            public const string DATA_CENTER = "Data Center:";
            public const string USE_CASE = "Use Case:";
            public const string REGION = "Region:";
            public const string SOURCE = "Source:";
        }

        // Lead scoring tags
        public static class LeadScoringTags
        {
            public const string HOT_LEAD = "Hot Lead";
            public const string WARM_LEAD = "Warm Lead";
            public const string COLD_LEAD = "Cold Lead";
            public const string QUALIFIED = "Qualified Lead";
            public const string UNQUALIFIED = "Unqualified Lead";
        }

        // Campaign-specific tags
        public static class CampaignTags
        {
            public const string Q1_2025 = "Q1 2025 Campaign";
            public const string Q2_2025 = "Q2 2025 Campaign";
            public const string CYBERSECURITY_AWARENESS = "Cybersecurity Awareness Month";
            public const string HOLIDAY_PROMOTION = "Holiday Promotion";
        }

        // Helper methods for tag generation
        public static string GenerateIndustryTag(string industry)
        {
            return $"{TagPrefixes.INDUSTRY} {industry}";
        }

        public static string GenerateCompanySizeTag(string size)
        {
            return $"{TagPrefixes.COMPANY_SIZE} {size}";
        }

        public static string GenerateProductTag(string product)
        {
            return $"{TagPrefixes.PRODUCT} {product}";
        }

        public static string GenerateDataCenterTag(string dataCenter)
        {
            return $"{TagPrefixes.DATA_CENTER} {dataCenter}";
        }

        public static string GenerateUseCaseTag(string useCase)
        {
            return $"{TagPrefixes.USE_CASE} {useCase}";
        }

        public static string GenerateSourceTag(string source)
        {
            return $"{TagPrefixes.SOURCE} {source}";
        }
    }
}
