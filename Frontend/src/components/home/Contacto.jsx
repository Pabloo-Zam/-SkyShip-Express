import * as Sentry from "@sentry/react";

function Contacto() {
  const probarMonitoreo = () => {
    try {
      throw new Error("Error de prueba enviado desde el frontend de SkyShip Express");
    } catch (error) {
      Sentry.captureException(error);
      alert("Evento enviado a Sentry correctamente");
    }
  };

  return (
    <section className="seccion seccion-clara">
      <div className="contenedor">
        <h2>Contacto</h2>

        <form className="formulario-contacto">
          <input type="text" placeholder="Nombre completo" />
          <input type="email" placeholder="Correo electrónico" />
          <input type="text" placeholder="Teléfono" />
          <textarea rows="5" placeholder="Escribe tu mensaje"></textarea>
          <button type="submit" className="boton-principal">
            Enviar mensaje
          </button>
        </form>

        <div style={{ marginTop: "1rem" }}>
          <button
            type="button"
            className="boton-secundario"
            onClick={probarMonitoreo}
          >
            Probar monitoreo
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contacto;