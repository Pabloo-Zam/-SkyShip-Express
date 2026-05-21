function ResumenDashboard({ usuarios = [], envios = [] }) {
  const totalUsuarios = usuarios.length;
  const totalEnvios = envios.length;
  const enviosPendientes = envios.filter((e) => e.estado === "pendiente").length;
  const regiones = [...new Set(envios.map((e) => e.destino))].length;

  return (
    <div className="grid-admin">
      <div className="tarjeta-admin">
        <h3>Envíos registrados</h3>
        <p>{totalEnvios}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Usuarios registrados</h3>
        <p>{totalUsuarios}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Regiones activas</h3>
        <p>{regiones}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Envíos pendientes</h3>
        <p>{enviosPendientes}</p>
      </div>
    </div>
  );
}

export default ResumenDashboard;