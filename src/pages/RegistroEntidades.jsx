import logo from "../assets/logo.jpg";

import React, { useState } from "react";
import "./RegistroEntidades.css";

const RegistroEntidades = () => {
  const [formData, setFormData] = useState({
    razonSocial: "",
    tipoDocumento: "",
    identificacion: "",
    correo: "",
    telefono: "",
    rut: null,
    camaraComercio: null,
    contrasena: "",
    confirmarContrasena: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Cuenta creada correctamente (simulación)");
  };

  return (
    <div className="registro-container">
      <div className="registro-card">
        <img src={logo} alt="UrbanReport Logo" className="logo" />
        <h2>REGISTRO DE ENTIDADES</h2>

        <form onSubmit={handleSubmit}>
          <label>Razón social:</label>
          <input name="razonSocial" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Tipo de documento:</label>
          <input name="tipoDocumento" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Identificación:</label>
          <input name="identificacion" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Correo:</label>
          <input type="email" name="correo" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Número de teléfono:</label>
          <input name="telefono" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Adjuntar RUT:</label>
          <div className="file-upload">
            <input type="file" name="rut" onChange={handleChange} />
          </div>

          <label>Adjuntar cámara de comercio:</label>
          <div className="file-upload">
            <input type="file" name="camaraComercio" onChange={handleChange} />
          </div>

          <label>Contraseña:</label>
          <input type="password" name="contrasena" onChange={handleChange} placeholder="Escribe aquí..." />

          <label>Confirmar contraseña:</label>
          <input type="password" name="confirmarContrasena" onChange={handleChange} placeholder="Escribe aquí..." />

          <button type="submit" className="btn-crear">crear cuenta de usuario</button>
        </form>
      </div>
    </div>
  );
};

export default RegistroEntidades;
