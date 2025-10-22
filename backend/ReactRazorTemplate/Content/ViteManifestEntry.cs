using System.Text.Json.Serialization;

namespace ReactRazorTemplate.Content;

public static partial class StaticContentProvider
{
    /// <summary>
    /// Represents an entry in the Vite manifest.json file.
    /// </summary>
    private class ViteManifestEntry
    {
        /// <summary>
        /// The output file path for this entry.
        /// </summary>
        [JsonPropertyName("file")]
        public required string File { get; set; }

        /// <summary>
        /// The name of the entry.
        /// </summary>
        [JsonPropertyName("name")]
        public string? Name { get; set; }
        
        /// <summary>
        /// The source file path for this entry.
        /// </summary>
        [JsonPropertyName("src")]
        public required string Src { get; set; }
        
        /// <summary>
        /// Indicates whether this entry is the main entry point.
        /// </summary>
        [JsonPropertyName("isEntry")]
        public bool? IsEntry { get; set; }
        
        /// <summary>
        /// The associated CSS files for this entry.
        /// </summary>
        [JsonPropertyName("css")]
        public string[]? Css { get; set; }

        /// <summary>
        /// The associated asset files for this entry.
        /// </summary>
        [JsonPropertyName("assets")]
        public string[]? Assets { get; set; }
    }
}
