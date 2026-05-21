import { useState } from "react";

function TablaEnviosAdmin({ envios = [], onActualizar, onEliminar }) {
  const [editandoId, setEditandoId] = useState(null);
  const [formulario, setFormulario] = useState({
    destino: "",
    descripcion: "",
    estado: "pendiente",
    costo_estimado: "",
  });

  const iniciarEdicion = (envio) => {
    setEditandoId(envio.id);
    setFormulario({
      destino: envio.destino,
      descripcion: envio.descripcion || "",
      estado: envio.estado,
      costo_estimado: envio.costo_estimado,
    });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario({
      destino: "",
      descripcion: "",
      estado: "pendiente",
      costo_estimado: "",
    });
  };

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const guardarEdicion = (id) => {
    onActualizar(id, formulario);
    cancelarEdicion();
  };

  return (
    <div className="tabla-admin">
      <h2>Envíos</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Guía</th>
            <th>Cliente</th>
            <th>Destino</th>
            <th>Estado</th>
            <th>Costo</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {envios.map((envio) => (
            <tr key={envio.id}>
              <td>{envio.id}</td>
              <td>{envio.codigo_guia}</td>
              <td>{envio.nombre_completo}</td>

              <td>
                {editandoId === envio.id ? (
                  <input
                    type="text"
                    name="destino"
                    value={formulario.destino}
                    onChange={manejarCambio}
                  />
                ) : (
                  envio.destino
                )}
              </td>

              <td>
                {editandoId === envio.id ? (
                  <select
                    name="estado"
                    value={formulario.estado}
                    onChange={manejarCambio}
                  >
                    <option value="pendiente">pendiente</option>
                    <option value="en_transito">en_transito</option>
                    <option value="entregado">entregado</option>
                  </select>
                ) : (
                  envio.estado
                )}
              </td>

              <td>
                {editandoId === envio.id ? (
                  <input
                    type="number"
                    name="costo_estimado"
                    value={formulario.costo_estimado}
                    onChange={manejarCambio}
                  />
                ) : (
                  `Q${Number(envio.costo_estimado).toFixed(2)}`
                )}
              </td>

              <td>
                <div className="acciones-inline">
                  {editandoId === envio.id ? (
                    <>
                      <button
                        type="button"
                        className="boton-principal"
                        onClick={() => guardarEdicion(envio.id)}
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        className="boton-secundario"
                        onClick={cancelarEdicion}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="boton-secundario"
                        onClick={() => iniciarEdicion(envio)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="boton-eliminar"
                        onClick={() => onEliminar(envio.id)}
                      >
                        Eliminar
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaEnviosAdmin;