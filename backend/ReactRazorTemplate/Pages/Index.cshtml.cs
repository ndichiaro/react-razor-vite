using Microsoft.AspNetCore.Mvc.RazorPages;

namespace ReactRazorTemplate.Pages;

public class IndexModel(IWebHostEnvironment environment) : PageModel
{
    private readonly IWebHostEnvironment _environment = environment;

    public bool IsDevelopment => _environment.IsDevelopment();

    public void OnGet()
    {

    }
}
