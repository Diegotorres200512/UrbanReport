// src/pages/App.jsx
import { Link } from "react-router-dom";
import "./App.css";
import logo from "../assets/logo.jpg";

function App() {
  return (
    <div className="login-container">
      <header className="header">
        <img src={logo} alt="Logo" className="logo" />
      </header>

      <div className="login-card">
        <h1 className="login-title">Iniciar sesión</h1>
        <form>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" placeholder="ejemplo@correo.com" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input type="password" id="password" placeholder="********" required />
          </div>

          <button type="submit" className="login-btn">Entrar</button>

          <p className="login-footer">
            ¿No tienes cuenta? <Link to="/role-selection">Regístrate</Link>
          </p>
        </form>
      </div>

      <footer className="footer">
        <p className="footer-text">🙌🏾 Transformando datos en acción — Urban Report</p>
      </footer>
    </div>
  );
}

export default App;
