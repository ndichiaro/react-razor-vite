using Microsoft.AspNetCore.Mvc.RazorPages;

namespace ReactRazorTemplate.Content;

/// <summary>
/// Provides methods to retrieve static content paths for scripts and styles.
/// </summary>
public static class StaticContentProvider
{
    /// <summary>
    /// Retrieves the static content (script and style paths) for the given PageModel.
    /// </summary>
    public static StaticContent GetStaticContent(this PageModel pageModel)
    {
        var hostingEnvironment = pageModel.HttpContext.RequestServices.GetRequiredService<IWebHostEnvironment>();

        var script = GetStaticFileFromWebRoot(hostingEnvironment.WebRootPath, "assets", "index", "js");
        var style = GetStaticFileFromWebRoot(hostingEnvironment.WebRootPath, "assets", "index", "css");

        return new StaticContent(script, style);
    }
    
    /// <summary>
    /// Gets the static file path from the web root based on the provided parameters.
    /// </summary>
    private static string GetStaticFileFromWebRoot(string rootPath, string assetPath, string name, string extension)
    {
        var contentPath = Path.Combine(rootPath, assetPath);
        var files = Directory.GetFiles(contentPath);

        return files.Select(f => f[rootPath.Length..]).Single(f => f.EndsWith($".{extension}") && f.Contains(name));
    }
}
