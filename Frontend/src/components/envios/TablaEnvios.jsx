function TablaEnvios({ envios = [] }) {
  return (
    <div className="tabla-admin">
      <h2>Mis envíos</h2>
      <table>
        <thead>
          <tr>
            <th>Código de guía</th>
            <th>Origen</th>
            <th>Destino</th>
            <th>Peso (KG)</th>
            <th>Fecha de creación</th>
            <th>Estado</th>
            <th>Costo estimado</th>
          </tr>
        </thead>
        <tbody>
          {envios.length > 0 ? (
            envios.map((envio) => (
              <tr key={envio.id}>
                <td>{envio.codigo_guia}</td>
                <td>{envio.origen}</td>
                <td>{envio.destino}</td>
                <td>{envio.peso_kg}</td>
                <td>{new Date(envio.fecha_creacion).toLocaleDateString()}</td>
                <td>{envio.estado}</td>
                <td>Q{Number(envio.costo_estimado).toFixed(2)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No tienes envíos registrados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TablaEnvios;