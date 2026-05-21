function TablaEnvios({ envios = [] }) {
  return (
    <div className="tabla-admin">
      <h2>Mis envíos</h2>
      <table>
        <thead>
          <tr>
            <th>Código de guía</th>
            <th>Destino</th>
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
                <td>{envio.destino}</td>
                <td>{new Date(envio.fecha_creacion).toLocaleDateString()}</td>
                <td>{envio.estado}</td>
                <td>Q{Number(envio.costo_estimado).toFixed(2)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No tienes envíos registrados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TablaEnvios;