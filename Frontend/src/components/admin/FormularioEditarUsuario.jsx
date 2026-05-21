function FormularioEditarUsuario() {
  return (
    <form className="formulario-admin">
      <h2>Editar usuario</h2>
      <input type="text" placeholder="Nombre" />
      <input type="email" placeholder="Correo" />
      <select>
        <option>cliente</option>
        <option>admin</option>
      </select>
      <button type="submit" className="boton-principal">
        Guardar cambios
      </button>
    </form>
  );
}

export default FormularioEditarUsuario;