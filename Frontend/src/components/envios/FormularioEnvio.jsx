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
      await crearEnvio({
        usuario_id: usuario.id,
        destino: formulario.destino,
        descripcion: formulario.descripcion,
        costo_estimado: formulario.costo_estimado,
      });

      alert("Envío creado correctamente");
      navigate("/mis-envios");
    } catch (err) {
      setError(err.response?.data?.mensaje || "Error al crear envío");
    }
  };

  return (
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

      {error && <p className="mensaje-error">{error}</p>}

      <button type="submit" className="boton-principal">
        Registrar envío
      </button>
    </form>
  );
}

export default FormularioEnvio;