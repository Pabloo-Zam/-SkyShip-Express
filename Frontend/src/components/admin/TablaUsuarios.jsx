import { useState } from "react";

function TablaUsuarios({ usuarios = [], onActualizar, onEliminar }) {
  const [editandoId, setEditandoId] = useState(null);
  const [formulario, setFormulario] = useState({
    nombre_completo: "",
    correo: "",
    telefono: "",
    direccion: "",
    rol: "cliente",
  });

  const iniciarEdicion = (usuario) => {
    setEditandoId(usuario.id);
    setFormulario({
      nombre_completo: usuario.nombre_completo,
      correo: usuario.correo,
      telefono: usuario.telefono,
      direccion: usuario.direccion,
      rol: usuario.rol,
    });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario({
      nombre_completo: "",
      correo: "",
      telefono: "",
      direccion: "",
      rol: "cliente",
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
      <h2>Usuarios</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>

              <td>
                {editandoId === usuario.id ? (
                  <input
                    type="text"
                    name="nombre_completo"
                    value={formulario.nombre_completo}
                    onChange={manejarCambio}
                  />
                ) : (
                  usuario.nombre_completo
                )}
              </td>

              <td>
                {editandoId === usuario.id ? (
                  <input
                    type="email"
                    name="correo"
                    value={formulario.correo}
                    onChange={manejarCambio}
                  />
                ) : (
                  usuario.correo
                )}
              </td>

              <td>
                {editandoId === usuario.id ? (
                  <input
                    type="text"
                    name="telefono"
                    value={formulario.telefono}
                    onChange={manejarCambio}
                  />
                ) : (
                  usuario.telefono
                )}
              </td>

              <td>
                {editandoId === usuario.id ? (
                  <select
                    name="rol"
                    value={formulario.rol}
                    onChange={manejarCambio}
                  >
                    <option value="cliente">cliente</option>
                    <option value="admin">admin</option>
                  </select>
                ) : (
                  usuario.rol
                )}
              </td>

              <td>
                <div className="acciones-inline">
                  {editandoId === usuario.id ? (
                    <>
                      <button
                        type="button"
                        className="boton-principal"
                        onClick={() => guardarEdicion(usuario.id)}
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
                        onClick={() => iniciarEdicion(usuario)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="boton-eliminar"
                        onClick={() => onEliminar(usuario.id)}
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

export default TablaUsuarios;