import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import csharpLogo from '../assets/csharp-bot.svg'
import './Home.css'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="home">
      <div className="logos">
        <a href="https://vitejs.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + ASP.NET Core</h1>
      <div className="csharp-hero">
        <a href="https://dotnet.microsoft.com" target="_blank">
          <img src={csharpLogo} className="csharp-logo" alt="C# logo" />
        </a>
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/pages/Home.tsx</code> and save to test HMR
        </p>
      </div>
      <div className="navigation">
        <a href="/Privacy" className="nav-link">
          View Privacy Page →
        </a>
      </div>
      <p className="read-the-docs">
        Click on the Vite, React, and C# logos to learn more
      </p>
    </div>
  )
}