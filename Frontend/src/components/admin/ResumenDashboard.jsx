function ResumenDashboard({ usuarios = [], envios = [] }) {
  const totalUsuarios = usuarios.length;
  const totalEnvios = envios.length;
  const enviosPendientes = envios.filter((e) => e.estado === "pendiente").length;

  const regiones = [...new Set(envios.map((e) => e.destino))];
  const totalRegiones = regiones.length;

  const regionConteo = envios.reduce((acc, envio) => {
    acc[envio.destino] = (acc[envio.destino] || 0) + 1;
    return acc;
  }, {});

  const regionConMasEnvios =
    Object.keys(regionConteo).length > 0
      ? Object.entries(regionConteo).sort((a, b) => b[1] - a[1])[0][0]
      : "Sin datos";

  const costoPromedio =
    envios.length > 0
      ? (
          envios.reduce((acc, envio) => acc + Number(envio.costo_estimado), 0) /
          envios.length
        ).toFixed(2)
      : "0.00";

  const hoy = new Date();
  const mesActual = hoy.getMonth();
  const anioActual = hoy.getFullYear();

  const enviosMesActual = envios.filter((envio) => {
    const fecha = new Date(envio.fecha_creacion);
    return fecha.getMonth() === mesActual && fecha.getFullYear() === anioActual;
  }).length;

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
        <p>{totalRegiones}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Envíos pendientes</h3>
        <p>{enviosPendientes}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Región con más envíos</h3>
        <p>{regionConMasEnvios}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Costo promedio de envíos</h3>
        <p>Q{costoPromedio}</p>
      </div>

      <div className="tarjeta-admin">
        <h3>Envíos en el mes actual</h3>
        <p>{enviosMesActual}</p>
      </div>
    </div>
  );
}

export default ResumenDashboard;