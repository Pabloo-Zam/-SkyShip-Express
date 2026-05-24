import { useState } from "react";
import axios from "axios";

function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre_completo: "",
    correo: "",
    telefono: "",
    mensaje: "",
  });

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
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    if (name === "nombre_completo") {
      const soloLetras = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
      setFormulario({ ...formulario, [name]: soloLetras });
      return;
    }

    if (name === "telefono") {
      const soloNumeros = value.replace(/\D/g, "");
      setFormulario({ ...formulario, [name]: soloNumeros });
      return;
    }

    setFormulario({ ...formulario, [name]: value });
  };

  const validarFormulario = () => {
    const nombreValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(formulario.nombre_completo.trim());
    const correoValido = /^[^\s@]+@[^\s@]+\.com$/.test(formulario.correo.trim());
    const telefonoValido = /^\d+$/.test(formulario.telefono.trim());

    if (!nombreValido) {
      return "El nombre solo puede contener letras y espacios.";
    }

    if (!correoValido) {
      return "El correo debe tener un formato válido y terminar en .com.";
    }

    if (!telefonoValido) {
      return "El teléfono solo puede contener números.";
    }

    return "";
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      abrirModal("error", "Error de validación", errorValidacion);
      return;
    }

    try {
      await axios.post("http://localhost:4000/contactos", formulario);

      abrirModal("exito", "Éxito", "Mensaje enviado correctamente.");

      setFormulario({
        nombre_completo: "",
        correo: "",
        telefono: "",
        mensaje: "",
      });
    } catch (error) {
      abrirModal(
        "error",
        "Error",
        error.response?.data?.mensaje || "No se pudo enviar el mensaje."
      );
    }
  };

  return (
    <>
      {modalAbierto && (
        <div className="modal-overlay">
          <div className={`modal-mensaje ${modalTipo}`}>
            <h3>{modalTitulo}</h3>
            <p>{modalMensaje}</p>
            <button type="button" className="boton-principal" onClick={cerrarModal}>
              Aceptar
            </button>
          </div>
        </div>
      )}

      <section className="seccion seccion-clara">
        <div className="contenedor">
          <h2>Contacto</h2>

          <form className="formulario-contacto" onSubmit={manejarSubmit}>
            <input
              type="text"
              name="nombre_completo"
              placeholder="Nombre completo"
              value={formulario.nombre_completo}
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
            <textarea
              rows="5"
              name="mensaje"
              placeholder="Escribe tu mensaje"
              value={formulario.mensaje}
              onChange={manejarCambio}
              required
            />
            <button type="submit" className="boton-principal">
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contacto;