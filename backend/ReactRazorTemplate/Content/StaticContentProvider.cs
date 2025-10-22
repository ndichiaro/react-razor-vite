using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Text.Json;

namespace ReactRazorTemplate.Content;

/// <summary>
/// Provides methods to retrieve static content paths for scripts and styles.
/// </summary>
public static partial class StaticContentProvider
{
    /// <summary>
    /// Retrieves the static content (script and style paths) for the given PageModel.
    /// </summary>
    public static StaticContent GetStaticContent(this PageModel pageModel)
    {
        var hostingEnvironment = pageModel.HttpContext.RequestServices.GetRequiredService<IWebHostEnvironment>();
        
        var (script, style) = GetStaticContentFromManifest(hostingEnvironment.WebRootPath);

        return new StaticContent(script, style);
    }
    
    /// <summary>
    /// Gets the static file paths from the Vite manifest.json file.
    /// </summary>
    private static (string? script, string? style) GetStaticContentFromManifest(string rootPath)
    {
        var manifestPath = Path.Combine(rootPath, ".vite", "manifest.json");
        
        if (!File.Exists(manifestPath))
            return (null, null);
            
        try
        {
            var manifestContent = File.ReadAllText(manifestPath);
            var manifest = JsonSerializer.Deserialize<Dictionary<string, ViteManifestEntry>>(manifestContent);
            
            if (manifest == null)
                return (null, null);
                
            // Find the main entry point
            var mainEntry = manifest.Values.FirstOrDefault(entry => entry.IsEntry == true);
            
            if (mainEntry == null)
                return (null, null);
                
            var script = $"/{mainEntry.File}";
            var style = mainEntry.Css?.FirstOrDefault();
            var styleUrl = style != null ? $"/{style}" : null;
            
            return (script, styleUrl);
        }
        catch
        {
            return (null, null);
        }
    }
}
