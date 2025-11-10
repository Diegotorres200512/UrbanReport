// src/pages/About.jsx
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <header className="about-header">
        <div className="about-logo">
          <img src={logo} alt="UrbanReport Logo" />
          <h2>UrbanReport</h2>
        </div>
        <div className="about-buttons">
          <Link to="/login" className="blue-btn">Iniciar sesión</Link>
          <Link to="/role-selection" className="yellow-btn">Registrarse</Link>
        </div>
      </header>

      <main className="about-content">
        <p className="subtitle">🌍 <i>UrbanReport: La voz de tu comunidad</i></p>

        <p className="quote">
          🕊 “Una plataforma donde los ciudadanos reportan, las entidades responden
          y juntos mejoramos Buenaventura.”
        </p>

        <ul className="about-list">
          <li>🍀 Reportar problemas de tu barrio</li>
          <li>🗺️ Ver los reportes de otros ciudadanos</li>
          <li>🏛️ Hacer seguimiento y calificar la atención recibida</li>
          <li>💚 Ser parte activa del cambio que nuestra ciudad necesita</li>
        </ul>
      </main>

      <footer className="about-footer">
        💚 “Cada reporte es una semilla de cambio. ¡Hagamos florecer Buenaventura!” 🌱
      </footer>
    </div>
  );
}

export default About;
