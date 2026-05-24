import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { cotizarEnvio, crearEnvio } from "../../services/envioService";

function FormularioEnvio() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    origen: "",
    destino: "",
    descripcion: "",
    peso_kg: "",
  });

  const [cotizacion, setCotizacion] = useState(null);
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

    if (name === "peso_kg") {
      const soloNumeros = value.replace(/[^0-9.]/g, "");
      setFormulario({
        ...formulario,
        [name]: soloNumeros,
      });
      return;
    }

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarCotizacion = async (e) => {
    e.preventDefault();

    if (!formulario.origen || !formulario.destino || !formulario.descripcion || !formulario.peso_kg) {
      abrirModal("error", "Error", "Completa todos los campos antes de cotizar.");
      return;
    }

    try {
      const respuesta = await cotizarEnvio({
        destino: formulario.destino,
        peso_kg: formulario.peso_kg,
      });

      setCotizacion(respuesta);
    } catch (error) {
      abrirModal(
        "error",
        "Error",
        error.response?.data?.mensaje || "No se pudo calcular la cotización."
      );
    }
  };

  const aceptarCotizacion = async () => {
    try {
      const respuesta = await crearEnvio({
        usuario_id: usuario.id,
        origen: formulario.origen,
        destino: formulario.destino,
        descripcion: formulario.descripcion,
        peso_kg: formulario.peso_kg,
        aceptar_cotizacion: true,
      });

      abrirModal(
        "exito",
        "Éxito",
        `Se registró el envío exitosamente. Código de guía: ${respuesta.codigo_guia}`
      );

      setFormulario({
        origen: "",
        destino: "",
        descripcion: "",
        peso_kg: "",
      });

      setCotizacion(null);

      setTimeout(() => {
        navigate("/mis-envios");
      }, 1800);
    } catch (error) {
      abrirModal(
        "error",
        "Error",
        error.response?.data?.mensaje || "No se pudo registrar el envío."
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

      <form className="formulario-envio" onSubmit={manejarCotizacion}>
        <input
          type="text"
          name="origen"
          placeholder="Origen"
          value={formulario.origen}
          onChange={manejarCambio}
          required
        />

        <input
          type="text"
          name="destino"
          placeholder="Destino"
          value={formulario.destino}
          onChange={manejarCambio}
          required
        />

        <textarea
          name="descripcion"
          placeholder="Descripción del envío"
          value={formulario.descripcion}
          onChange={manejarCambio}
          required
        />

        <input
          type="text"
          name="peso_kg"
          placeholder="Peso del paquete en KG"
          value={formulario.peso_kg}
          onChange={manejarCambio}
          required
        />

        <button type="submit" className="boton-principal">
          Calcular cotización
        </button>
      </form>

      {cotizacion && (
        <div className="message-box exito" style={{ marginTop: "1rem" }}>
          <strong>Cotización estimada</strong>
          <p>Destino: {cotizacion.destino}</p>
          <p>Peso: {cotizacion.peso_kg} kg</p>
          <p>Costo estimado: Q{Number(cotizacion.costo_estimado).toFixed(2)}</p>

          <div style={{ marginTop: "1rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button type="button" className="boton-principal" onClick={aceptarCotizacion}>
              Aceptar cotización y registrar envío
            </button>

            <button
              type="button"
              className="boton-secundario"
              onClick={() => setCotizacion(null)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default FormularioEnvio;