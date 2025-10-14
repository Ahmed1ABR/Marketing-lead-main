using System.Text;
using System.Text.Json;
using Microsoft.Extensions.Options;
using CybersecurityLandingPage.Models;
using CybersecurityLandingPage.Services;

namespace CybersecurityLandingPage.Services
{
    public interface IMailchimpService
    {
        Task<ApiResponse> SubscribeCybersecurityFormAsync(CybersecurityFormData formData);
        Task<ApiResponse> SubscribeFreePlanFormAsync(FreePlanFormData formData);
        Task<ApiResponse> SubscribeDemoFormAsync(DemoFormData formData);
    }

    public class MailchimpService : IMailchimpService
    {
        private readonly HttpClient _httpClient;
        private readonly IOptions<MailchimpConfig> _config;
        private readonly ILogger<MailchimpService> _logger;

        public MailchimpService(HttpClient httpClient, IOptions<MailchimpConfig> config, ILogger<MailchimpService> logger)
        {
            _httpClient = httpClient;
            _config = config;
            _logger = logger;
        }

        public async Task<ApiResponse> SubscribeCybersecurityFormAsync(CybersecurityFormData formData)
        {
            try
            {
                var subscriberData = PrepareCybersecurityMailchimpData(formData);
                var result = await SubscribeToMailchimpAsync(subscriberData);
                
                _logger.LogInformation("Successfully processed Cybersecurity Newsletter form submission for {Email}", formData.EMAIL);
                
                return new ApiResponse
                {
                    Success = true,
                    Message = "Successfully processed Cybersecurity Newsletter",
                    Data = new { 
                        Email = subscriberData.EmailAddress,
                        FormType = "Cybersecurity Newsletter",
                        Tags = subscriberData.Tags
                    }
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing cybersecurity form submission for {Email}", formData.EMAIL);
                return new ApiResponse
                {
                    Success = false,
                    Error = "Failed to process cybersecurity form submission",
                    Message = ex.Message
                };
            }
        }

        public async Task<ApiResponse> SubscribeFreePlanFormAsync(FreePlanFormData formData)
        {
            try
            {
                var subscriberData = PrepareFreePlanMailchimpData(formData);
                var result = await SubscribeToMailchimpAsync(subscriberData);
                
                _logger.LogInformation("Successfully processed Free Plan Request form submission for {Email}", formData.Email);
                
                return new ApiResponse
                {
                    Success = true,
                    Message = "Successfully processed Free Plan Request",
                    Data = new { 
                        Email = subscriberData.EmailAddress,
                        FormType = "Free Plan Request",
                        Tags = subscriberData.Tags
                    }
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing free plan form submission for {Email}", formData.Email);
                return new ApiResponse
                {
                    Success = false,
                    Error = "Failed to process free plan form submission",
                    Message = ex.Message
                };
            }
        }

        public async Task<ApiResponse> SubscribeDemoFormAsync(DemoFormData formData)
        {
            try
            {
                var subscriberData = PrepareDemoMailchimpData(formData);
                var result = await SubscribeToMailchimpAsync(subscriberData);
                
                _logger.LogInformation("Successfully processed Demo Request form submission for {Email}", formData.WorkEmail);
                
                return new ApiResponse
                {
                    Success = true,
                    Message = "Successfully processed Demo Request",
                    Data = new { 
                        Email = subscriberData.EmailAddress,
                        FormType = "Demo Request",
                        Tags = subscriberData.Tags
                    }
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing demo form submission for {Email}", formData.WorkEmail);
                return new ApiResponse
                {
                    Success = false,
                    Error = "Failed to process demo form submission",
                    Message = ex.Message
                };
            }
        }

        private MailchimpSubscriberData PrepareCybersecurityMailchimpData(CybersecurityFormData formData)
        {
            var tags = new List<string> { TagConfiguration.FormTags.CYBERSECURITY_NEWSLETTER };

            return new MailchimpSubscriberData
            {
                EmailAddress = formData.EMAIL,
                Status = "subscribed",
                MergeFields = new Dictionary<string, object>
                {
                    ["FNAME"] = formData.FNAME,
                    ["LNAME"] = formData.LNAME,
                    ["COMPANY"] = formData.COMPANY,
                    ["JOBTITLE"] = formData.JOBTITLE,
                    ["INDUSTRY"] = formData.INDUSTRY,
                    ["CHALLENGES"] = formData.CHALLENGES
                },
                Tags = tags
            };
        }

        private MailchimpSubscriberData PrepareFreePlanMailchimpData(FreePlanFormData formData)
        {
            var productInterest = formData.SoftwareInterestFreePlan == "0" 
                ? TagConfiguration.ProductTags.EPM 
                : TagConfiguration.ProductTags.SRA;

            var dataLocation = TagConfiguration.DataCenterTags.GetValueOrDefault(formData.Datacenters, "Unknown");
            var tags = new List<string> { TagConfiguration.FormTags.FREE_PLAN_REQUEST };

            return new MailchimpSubscriberData
            {
                EmailAddress = formData.Email,
                Status = "subscribed",
                MergeFields = new Dictionary<string, object>
                {
                    ["FNAME"] = formData.FullName.Split(' ')[0],
                    ["LNAME"] = string.Join(" ", formData.FullName.Split(' ').Skip(1)),
                    ["COMPANY"] = formData.Company,
                    ["PHONE"] = formData.Phone,
                    ["CONTACT_TIME"] = formData.ContactTime ?? "",
                    ["PRODUCT_INTEREST"] = productInterest,
                    ["DATA_LOCATION"] = dataLocation
                },
                Tags = tags
            };
        }

        private MailchimpSubscriberData PrepareDemoMailchimpData(DemoFormData formData)
        {
            var tags = new List<string> { TagConfiguration.FormTags.DEMO_REQUEST };
            
            // Add product-specific tags
            if (formData.Products.Contains("epm"))
            {
                tags.Add(TagConfiguration.ProductTags.EPM);
            }
            if (formData.Products.Contains("sra"))
            {
                tags.Add(TagConfiguration.ProductTags.SRA);
            }

            return new MailchimpSubscriberData
            {
                EmailAddress = formData.WorkEmail,
                Status = "subscribed",
                MergeFields = new Dictionary<string, object>
                {
                    ["FNAME"] = formData.FullName.Split(' ')[0],
                    ["LNAME"] = string.Join(" ", formData.FullName.Split(' ').Skip(1)),
                    ["COMPANY"] = formData.CompanyName,
                    ["PHONE"] = formData.Phone,
                    ["COUNTRY"] = formData.Country,
                    ["PRODUCT_INTEREST"] = string.Join(", ", formData.Products.Select(p => p.ToUpper()))
                },
                Tags = tags
            };
        }

        private async Task<object> SubscribeToMailchimpAsync(MailchimpSubscriberData subscriberData)
        {
            var config = _config.Value;
            var url = $"https://{config.DataCenter}.api.mailchimp.com/3.0/lists/{config.ListId}/members";
            
            var json = JsonSerializer.Serialize(subscriberData, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            });

            var content = new StringContent(json, Encoding.UTF8, "application/json");
            
            var authHeader = Convert.ToBase64String(Encoding.ASCII.GetBytes($"anystring:{config.ApiKey}"));
            _httpClient.DefaultRequestHeaders.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Basic", authHeader);

            var response = await _httpClient.PostAsync(url, content);
            var responseContent = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                var errorData = JsonSerializer.Deserialize<JsonElement>(responseContent);
                var errorMessage = errorData.TryGetProperty("detail", out var detail) ? detail.GetString() : $"Mailchimp API error: {response.StatusCode}";
                throw new Exception(errorMessage);
            }

            return JsonSerializer.Deserialize<object>(responseContent) ?? new object();
        }
    }
}
