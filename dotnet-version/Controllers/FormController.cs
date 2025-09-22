using Microsoft.AspNetCore.Mvc;
using CybersecurityLandingPage.Models;
using CybersecurityLandingPage.Services;

namespace CybersecurityLandingPage.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FormController : ControllerBase
    {
        private readonly IMailchimpService _mailchimpService;
        private readonly ILogger<FormController> _logger;

        public FormController(IMailchimpService mailchimpService, ILogger<FormController> logger)
        {
            _mailchimpService = mailchimpService;
            _logger = logger;
        }

        [HttpPost("submit")]
        public async Task<IActionResult> SubmitForm([FromBody] CybersecurityFormData formData)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ApiResponse
                {
                    Success = false,
                    Error = "Validation failed",
                    Message = "Please check your form data and try again."
                });
            }

            var result = await _mailchimpService.SubscribeCybersecurityFormAsync(formData);
            
            if (result.Success)
            {
                return Ok(result);
            }
            else
            {
                return StatusCode(500, result);
            }
        }

        [HttpPost("free-plan-submit")]
        public async Task<IActionResult> SubmitFreePlanForm([FromBody] FreePlanFormData formData)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ApiResponse
                {
                    Success = false,
                    Error = "Validation failed",
                    Message = "Please check your form data and try again."
                });
            }

            var result = await _mailchimpService.SubscribeFreePlanFormAsync(formData);
            
            if (result.Success)
            {
                return Ok(result);
            }
            else
            {
                return StatusCode(500, result);
            }
        }

        [HttpPost("demo-submit")]
        public async Task<IActionResult> SubmitDemoForm([FromBody] DemoFormData formData)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ApiResponse
                {
                    Success = false,
                    Error = "Validation failed",
                    Message = "Please check your form data and try again."
                });
            }

            var result = await _mailchimpService.SubscribeDemoFormAsync(formData);
            
            if (result.Success)
            {
                return Ok(result);
            }
            else
            {
                return StatusCode(500, result);
            }
        }

        [HttpGet("health")]
        public IActionResult HealthCheck()
        {
            return Ok(new { Status = "Healthy", Timestamp = DateTime.UtcNow });
        }
    }
}
