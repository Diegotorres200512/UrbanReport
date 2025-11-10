import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";
import logo from "../assets/logo.jpg";
import apple from "../assets/apple.png";
import google from "../assets/google.png";

const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="role-container">
      {/* Header */}
      <header className="role-header">
        <div className="header-left">
          <img src={logo} alt="UrbanReport Logo" className="logo" />
          
        </div>
        <div className="header-right">
          <p>
            🌟¡Forma parte del cambio en Buenaventura! <br />
            <span>
              Antes de continuar, dinos quién eres para crear tu cuenta.
            </span>
          </p>
        </div>
      </header>

      {/* Roles */}
      <main className="role-content">
        {/* Ciudadano */}
        <div className="role-card">
          <p>“Soy un ciudadano y quiero reportar y mejorar mi comunidad.”</p>
          <div className="buttons">
            <button
              className="btn blue"
              onClick={() => navigate("/registro-ciudadanos")}
            >
              Registrarme manualmente
            </button>
            <span>o iniciar sesión con:</span>
            <div className="icons">
              <img src={google} alt="Google logo" className="google-icon" />
              <img src={apple} alt="Apple logo" className="apple-icon" />
            </div>
          </div>
        </div>

        {/* Entidad pública */}
        <div className="role-card">
          <p>
            “Soy una entidad pública y deseo recibir y atender reportes
            ciudadanos.”
          </p>
          <div className="buttons">
            <button
              className="btn dark-blue"
              onClick={() => navigate("/registro-entidades")}
            >
              Registrarme manualmente
            </button>
            <span>o iniciar sesión con:</span>
            <div className="icons">
              <img src={google} alt="Google logo" className="google-icon" />
              <img src={apple} alt="Apple logo" className="apple-icon" />
            </div>
          </div>
        </div>

        {/* Administrador */}
        <div className="role-card">
          <p>
            “Soy un administrador y deseo supervisar la gestión de la
            plataforma.”
          </p>
          <div className="buttons">
            <button
              className="btn yellow"
              onClick={() => navigate("/registro-administradores")}
            >
              Registrarme manualmente
            </button>
            <span>o iniciar sesión con:</span>
            <div className="icons">
              <img src={google} alt="Google logo" className="google-icon" />
              <img src={apple} alt="Apple logo" className="apple-icon" />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="role-footer">
        <p>
          Cada botón lleva al formulario de registro correspondiente, con los
          campos adaptados según el rol.
        </p>
        <p className="slogan">
          💚 “Cada reporte es una semilla de cambio. ¡Hagamos florecer
          Buenaventura!” 🌱
        </p>
      </footer>
    </div>
  );
};

export default RoleSelection;
