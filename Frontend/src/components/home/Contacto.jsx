import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function Contacto() {
  const [formData, setFormData] = useState({
    nombre_completo: "",
    correo: "",
    telefono: "",
    mensaje: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "nombre_completo") {
      const soloLetras = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
      setFormData({ ...formData, [name]: soloLetras });
      return;
    }

    if (name === "telefono") {
      const soloNumeros = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: soloNumeros });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const validarFormulario = () => {
    const nombreValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(
      formData.nombre_completo.trim()
    );
    const correoValido = /^[^\s@]+@[^\s@]+\.com$/.test(
      formData.correo.trim()
    );
    const telefonoValido = /^\d+$/.test(formData.telefono.trim());

    if (!nombreValido) {
      return "El nombre solo puede contener letras y espacios.";
    }

    if (!correoValido) {
      return "El correo debe tener un formato válido y terminar en .com.";
    }

    if (!telefonoValido) {
      return "El teléfono solo debe contener números.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setStatus(errorValidacion);
      return;
    }

    setStatus("Enviando...");

    try {
      const response = await fetch(`${API_URL}/contactos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("Mensaje enviado correctamente.");
        setFormData({
          nombre_completo: "",
          correo: "",
          telefono: "",
          mensaje: "",
        });
      } else {
        setStatus(data.mensaje || "No se pudo enviar el mensaje.");
      }
    } catch (error) {
      setStatus("Error al conectar con el servidor.");
    }
  };

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="encabezado-seccion">
          <h2>Contacto</h2>
          <p>
            Envíanos tu consulta y nuestro equipo te responderá lo antes posible.
          </p>
        </div>

        <form className="formulario-contacto" onSubmit={handleSubmit}>
          <div className="grupo-campo">
            <label htmlFor="nombre_completo">Nombre completo</label>
            <input
              id="nombre_completo"
              type="text"
              name="nombre_completo"
              value={formData.nombre_completo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grupo-campo">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grupo-campo">
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono"
              type="text"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grupo-campo">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5"
              value={formData.mensaje}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="boton-principal">
            Enviar mensaje
          </button>

          {status && (
            <p className="mensaje-formulario">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contacto;