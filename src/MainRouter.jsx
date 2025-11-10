// src/MainRouter.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import About from "./pages/About";
import App from "./pages/App"; // Login
import RoleSelection from "./pages/RoleSelection";
import RegistroEntidades from "./pages/RegistroEntidades";
import RegistroCiudadanos from "./pages/RegistroCiudadanos";
import RegistroAdministradores from "./pages/RegistroAdministradores";

function MainRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página de bienvenida */}
        <Route path="/" element={<Welcome />} />

        {/* Página "Sobre UrbanReport" */}
        <Route path="/about" element={<About />} />

        {/* Página de login */}
        <Route path="/login" element={<App />} />

        {/* Selección de rol */}
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/registro-entidades" element={<RegistroEntidades />} />
        <Route path="/registro-ciudadanos" element={<RegistroCiudadanos />} />
        <Route path="/registro-administradores" element={<RegistroAdministradores />} />

        
      </Routes>
    </BrowserRouter>
  );
}

export default MainRouter;
