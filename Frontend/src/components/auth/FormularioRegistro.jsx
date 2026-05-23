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
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalTipo, setModalTipo] = useState("exito");
  const [modalTitulo, setModalTitulo] = useState("");
  const [modalMensaje, setModalMensaje] = useState("");

  const abrirModal = (tipo, titulo, mensaje) => {
    setModalTipo(tipo);
    setModalTitulo(titulo);
    setModalMensaje(mensaje);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);

    if (modalTipo === "exito") {
      navigate("/");
    }
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    if (name === "nombre") {
      const soloLetras = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
      setFormulario({
        ...formulario,
        [name]: soloLetras,
      });
      return;
    }

    if (name === "telefono") {
      const soloNumeros = value.replace(/\D/g, "");
      setFormulario({
        ...formulario,
        [name]: soloNumeros,
      });
      return;
    }

    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  const validarFormulario = () => {
    const nombreValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(formulario.nombre.trim());
    const correoValido = /^[^\s@]+@[^\s@]+\.com$/.test(formulario.correo.trim());
    const telefonoValido = /^[0-9]+$/.test(formulario.telefono.trim());

    if (!nombreValido) {
      return "El nombre solo puede contener letras y espacios.";
    }

    if (!correoValido) {
      return "El correo debe tener un formato válido y terminar en .com.";
    }

    if (!telefonoValido) {
      return "El teléfono solo puede contener números.";
    }

    if (formulario.password.trim().length < 4) {
      return "La contraseña debe tener al menos 4 caracteres.";
    }

    return "";
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      abrirModal("error", "Error de validación", errorValidacion);
      return;
    }

    try {
      await registrarUsuario(formulario);

      abrirModal("exito", "Registro exitoso", "Usuario registrado correctamente.");

      setFormulario({
        nombre: "",
        correo: "",
        telefono: "",
        direccion: "",
        password: "",
      });
    } catch (err) {
      const mensaje =
        err.response?.data?.mensaje || "Error al registrar usuario";
      setError(mensaje);
      abrirModal("error", "Error", mensaje);
    }
  };

  return (
    <>
      {modalAbierto && (
        <div className="modal-overlay">
          <div className={`modal-mensaje ${modalTipo}`}>
            <h3>{modalTitulo}</h3>
            <p>{modalMensaje}</p>
            <button
              type="button"
              className="boton-principal"
              onClick={cerrarModal}
            >
              Aceptar
            </button>
          </div>
        </div>
      )}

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
    </>
  );
}

export default FormularioRegistro;