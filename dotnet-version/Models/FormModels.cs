using System.ComponentModel.DataAnnotations;

namespace CybersecurityLandingPage.Models
{
    // Base form data interface
    public interface IBaseFormData
    {
        string Email { get; }
        string FullName { get; }
        string Company { get; }
        string Phone { get; }
    }

    // Cybersecurity newsletter form data
    public class CybersecurityFormData : IBaseFormData
    {
        [Required]
        public string FNAME { get; set; } = string.Empty;
        
        [Required]
        public string LNAME { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        public string EMAIL { get; set; } = string.Empty;
        
        [Required]
        public string COMPANY { get; set; } = string.Empty;
        
        [Required]
        public string JOBTITLE { get; set; } = string.Empty;
        
        [Required]
        public string INDUSTRY { get; set; } = string.Empty;
        
        public string CHALLENGES { get; set; } = string.Empty;
        
        [Required]
        public List<string> Topics { get; set; } = new();
        
        [Required]
        public bool GdprConsent { get; set; }

        // Interface implementation
        public string Email => EMAIL;
        public string FullName => $"{FNAME} {LNAME}";
        public string Company => COMPANY;
        public string Phone => string.Empty; // Not collected in this form
    }

    // Free plan form data
    public class FreePlanFormData : IBaseFormData
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        public string Company { get; set; } = string.Empty;
        
        [Required]
        public string Phone { get; set; } = string.Empty;
        
        public string? ContactTime { get; set; }
        
        [Required]
        public string SoftwareInterestFreePlan { get; set; } = string.Empty; // "0" for EPM, "1" for SRA
        
        [Required]
        public string Datacenters { get; set; } = string.Empty; // "20", "30", "10", "40", "60"
    }

    // Demo request form data
    public class DemoFormData : IBaseFormData
    {
        [Required]
        [EmailAddress]
        public string WorkEmail { get; set; } = string.Empty;
        
        [Required]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        public string CompanyName { get; set; } = string.Empty;
        
        [Required]
        public string Phone { get; set; } = string.Empty;
        
        [Required]
        public string Country { get; set; } = string.Empty;
        
        [Required]
        public List<string> Products { get; set; } = new();
        
        // Interface implementation
        public string Email => WorkEmail;
        public string Company => CompanyName;
    }

    // Mailchimp subscriber data
    public class MailchimpSubscriberData
    {
        public string EmailAddress { get; set; } = string.Empty;
        public string Status { get; set; } = "subscribed";
        public Dictionary<string, object> MergeFields { get; set; } = new();
        public List<string> Tags { get; set; } = new();
    }

    // API response model
    public class ApiResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public object? Data { get; set; }
        public string? Error { get; set; }
    }

    // Mailchimp configuration
    public class MailchimpConfig
    {
        public string ApiKey { get; set; } = string.Empty;
        public string ListId { get; set; } = string.Empty;
        public string DataCenter { get; set; } = string.Empty;
    }
}
