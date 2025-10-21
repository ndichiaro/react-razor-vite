import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import { MainLayout } from "./components/layouts"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
