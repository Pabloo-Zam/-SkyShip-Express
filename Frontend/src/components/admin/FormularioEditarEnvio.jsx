function FormularioEditarEnvio() {
  return (
    <form className="formulario-admin">
      <h2>Editar envío</h2>
      <input type="text" placeholder="Código de guía" />
      <input type="text" placeholder="Destino" />
      <select>
        <option>Pendiente</option>
        <option>En tránsito</option>
        <option>Entregado</option>
      </select>
      <button type="submit" className="boton-principal">
        Guardar cambios
      </button>
    </form>
  );
}

export default FormularioEditarEnvio;