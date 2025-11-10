
import logo from "../assets/logo.jpg";
import React, { useState } from "react";
import "./RegistroAdministradores.css";

const RegistroAdministradores = () => {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    tipoDocumento: "",
    identificacion: "",
    correo: "",
    telefono: "",
    contrasena: "",
    confirmarContrasena: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.contrasena !== formData.confirmarContrasena) {
      alert("Las contraseñas no coinciden");
      return;
    }

    console.log(formData);
    alert("Administrador registrado correctamente (simulación)");
  };

  return (
    <div className="registro-container">
      <div className="registro-card">
        <img src={logo} alt="UrbanReport Logo" className="logo" />
        <h2>REGISTRO DE ADMINISTRADORES</h2>

        <form onSubmit={handleSubmit}>
          <label>Nombre completo:</label>
          <input
            name="nombreCompleto"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Tipo de documento:</label>
          <input
            name="tipoDocumento"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Identificación:</label>
          <input
            name="identificacion"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Correo institucional:</label>
          <input
            type="email"
            name="correo"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Número de teléfono:</label>
          <input
            name="telefono"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Contraseña:</label>
          <input
            type="password"
            name="contrasena"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <label>Confirmar contraseña:</label>
          <input
            type="password"
            name="confirmarContrasena"
            onChange={handleChange}
            placeholder="Escribe aquí..."
          />

          <button type="submit" className="btn-crear">
            crear cuenta de usuario
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistroAdministradores;
