import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registrarUsuario } from "../../services/authService";

function FormularioRegistro() {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    password: "",
  });

  const [error, setError] = useState("");

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await registrarUsuario(formulario);
      alert("Usuario registrado correctamente");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.mensaje || "Error al registrar usuario");
    }
  };

  return (
    <form className="formulario-auth" onSubmit={manejarSubmit}>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre completo"
        value={formulario.nombre}
        onChange={manejarCambio}
        required
      />
      <input
        type="email"
        name="correo"
        placeholder="Correo electrónico"
        value={formulario.correo}
        onChange={manejarCambio}
        required
      />
      <input
        type="text"
        name="telefono"
        placeholder="Teléfono"
        value={formulario.telefono}
        onChange={manejarCambio}
        required
      />
      <input
        type="text"
        name="direccion"
        placeholder="Dirección"
        value={formulario.direccion}
        onChange={manejarCambio}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        value={formulario.password}
        onChange={manejarCambio}
        required
      />

      {error && <p className="mensaje-error">{error}</p>}

      <button type="submit" className="boton-principal">
        Registrarse
      </button>

      <p className="texto-registro-login">
        ¿Ya tienes cuenta?{" "}
        <Link to="/" className="enlace-login">
          Inicia sesión aquí
        </Link>
      </p>
    </form>
  );
}

export default FormularioRegistro;