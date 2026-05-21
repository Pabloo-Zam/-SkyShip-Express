import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { loginUsuario } from "../../services/authService";

function FormularioLogin() {
  const [formulario, setFormulario] = useState({
    correo: "",
    password: "",
  });

  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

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
      const respuesta = await loginUsuario(formulario);
      login(respuesta.usuario);

      if (respuesta.usuario.rol === "admin") {
        navigate("/admin");
      } else {
        navigate("/inicio");
      }
    } catch (err) {
      setError(err.response?.data?.mensaje || "Error al iniciar sesión");
    }
  };

  return (
    <form className="formulario-auth" onSubmit={manejarSubmit}>
      <input
        type="email"
        name="correo"
        placeholder="Correo electrónico"
        value={formulario.correo}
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
        Iniciar sesión
      </button>

      <p className="texto-registro-login">
        ¿No tienes cuenta?{" "}
        <Link to="/registro" className="enlace-login">
          Regístrate aquí
        </Link>
      </p>
    </form>
  );
}

export default FormularioLogin;