import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./styles.css"
import Navbar from "./componentes/Navbar"
import Inicio from "./pages/Inicio"
import Biografia from "./pages/Biografia"
import Logros from "./pages/Logros"
import Galeria from "./pages/Galeria"
import Contacto from "./pages/Contacto"
import Footer from "./componentes/Footer"


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/biografia" element={<Biografia />} />
        <Route path="/logros" element={<Logros />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>

        <Footer />

    </BrowserRouter>
  
  )
}

export default App