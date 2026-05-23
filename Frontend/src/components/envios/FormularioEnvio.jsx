import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { crearEnvio } from "../../services/envioService";

function FormularioEnvio() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    destino: "",
    descripcion: "",
    costo_estimado: "",
  });

  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMensajeExito("");

    try {
      await crearEnvio({
        usuario_id: usuario.id,
        destino: formulario.destino,
        descripcion: formulario.descripcion,
        costo_estimado: formulario.costo_estimado,
      });

      setMensajeExito("Se registró el envío exitosamente.");

      setFormulario({
        destino: "",
        descripcion: "",
        costo_estimado: "",
      });

      setTimeout(() => {
        navigate("/mis-envios");
      }, 1800);
    } catch (err) {
      setError(err.response?.data?.mensaje || "Error al crear envío");
    }
  };

  return (
    <>
      {mensajeExito && (
        <div className="message-box exito">
          <strong>Éxito</strong>
          <p>{mensajeExito}</p>
        </div>
      )}

      {error && (
        <div className="message-box error">
          <strong>Error</strong>
          <p>{error}</p>
        </div>
      )}

      <form className="formulario-envio" onSubmit={manejarSubmit}>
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
          type="number"
          name="costo_estimado"
          placeholder="Costo estimado"
          value={formulario.costo_estimado}
          onChange={manejarCambio}
          required
        />

        <button type="submit" className="boton-principal">
          Registrar envío
        </button>
      </form>
    </>
  );
}

export default FormularioEnvio;