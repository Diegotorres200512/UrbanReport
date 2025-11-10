// src/Welcome.jsx
import { Link } from "react-router-dom";
import "./Welcome.css";
import logo from "./assets/logo.jpg";

function Welcome() {
  return (
    <div className="welcome-container">
      <header className="header">
        <img src={logo} alt="Logo UrbanReport" className="logo" />
      </header>

      <div className="welcome-card">
        <h1 className="welcome-title">¡Bienvenido a UrbanReport! 🌆</h1>
        <p className="welcome-subtitle">📸 Cada foto, 💬 cada reporte, 🙌 cada gesto…</p>
        <p className="welcome-subtitle">🌱 Transforma las calles, los barrios y la esperanza de nuestra ciudad.</p>
        <p className="welcome-subtitle">💪 No esperes el cambio… ❤️ Sé el cambio que Buenaventura necesita.</p>
        <p className="welcome-subtitle">🌍 Tu voz cuenta. Tu acción inspira. Tu ciudad te lo agradecerá.</p>

        <div className="welcome-buttons">
          <Link to="/about" className="welcome-bnt">Continuar</Link>
        </div>
      </div>

      <footer className="footer">
        <p className="footer-text">💡 Conectando ciudadanos y soluciones — Urban Report</p>
      </footer>
    </div>
  );
}

export default Welcome;
