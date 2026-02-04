using System.ComponentModel.DataAnnotations;

namespace WebApplication1.DTOs
{
    // LoginDto.cs
    public class LoginDto
    {
        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Password is required")]
        [StringLength(9, MinimumLength = 9, ErrorMessage = "Password must be 9 digits")]
        public string Password { get; set; }
    }
}
