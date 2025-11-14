import { BrowserRouter, Routes, Route } from "react-router-dom"
import Employees from "./pages/Employees"
import CreateEmployee from "./pages/CreateEmployee"
import EditEmployee from "./pages/EditEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Employees />} />
        <Route path="/create" element={<CreateEmployee />} />
        <Route path="/edit/:id" element={<EditEmployee />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
