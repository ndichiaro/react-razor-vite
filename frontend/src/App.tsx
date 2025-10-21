import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import { MainLayout } from "./components/layouts"
import Privacy from "./pages/Privacy"
import Error from "./pages/Error"
import "./App.css"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="error" element={<Error />} />
      </Route>
    </Routes>
  )
}

export default App
