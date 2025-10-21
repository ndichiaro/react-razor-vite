import './Privacy.css'

export default function Privacy() {
  return (
    <div className="privacy-page">
      <div className="privacy-header">
        <h1>Privacy Page</h1>
        <p className="privacy-subtitle">
          Template Content - Demonstrating Client-Side Routing
        </p>
      </div>
      
      <div className="privacy-content">
        <section>
          <h2>🚀 Routing Demo</h2>
          <p>
            This is a sample page to demonstrate client-side routing in your 
            Vite + React + ASP.NET Core template application.
          </p>
        </section>

        <section>
          <h2>📝 Template Content</h2>
          <p>
            Replace this content with your actual privacy policy, terms of service, 
            or any other static pages your application needs.
          </p>
        </section>

        <section>
          <h2>🔗 Navigation & Routing</h2>
          <p>
            Notice how the URL changes when you navigate between pages, 
            demonstrating React Router working with ASP.NET Core.
          </p>
          <p>
            <strong>Important:</strong> Each React route needs a corresponding Razor page 
            (like <code>Privacy/Index.cshtml</code>) on the server. Without it, direct 
            navigation to <code>/privacy</code> would result in a 404 error since the 
            server-side route wouldn't exist.
          </p>
        </section>
      </div>

      <div className="privacy-navigation">
        <a href="/" className="back-link">
          ← Back to Home
        </a>
      </div>
    </div>
  )
}