namespace WebApplication1.DTOs
{
    // RegisterDto.cs
    using System.ComponentModel.DataAnnotations;

    namespace WebApplication1.DTOs
    {
        public class RegisterDto
        {
            [Required(ErrorMessage = "Full Name is required")]
            [RegularExpression(@"^[a-zA-Z\s]+$", ErrorMessage = "Name must contain letters only")]
            public string FullName { get; set; }

            [Required(ErrorMessage = "Email is required")]
            [EmailAddress(ErrorMessage = "Invalid email format")]
            public string Email { get; set; }

            [Required(ErrorMessage = "Password is required")]
            [StringLength(9, MinimumLength = 9, ErrorMessage = "Password must be exactly 9 digits")]
            [RegularExpression(@"^[0-9]+$", ErrorMessage = "Password must contain numbers only")]
            public string Password { get; set; }
        }
    }


}
