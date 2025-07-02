import { BrowserRouter, Routes, Route } from "react-router-dom";
// Se importan las rutas que se usan en la página
import Register from "./pages/Register";
import Login from "./pages/Login";
import Index from "./pages/Index"; // Página inicial para login o registro
import Home from "./pages/Home"; // Muestra los vuelos
import History from "./pages/PurchaseHistory";
import './App.css'
import "./styles/tailwind.css";

export default function App() {
  return (
    // BrowserRouter envuelve toda la aplicación para habilitar navegación y rutas
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} /> 
        <Route path="/register" element={<Register />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/home" element={<Home />} /> 
        <Route path="/history" element={<History />} /> 
      </Routes>
    </BrowserRouter>
  );
}

