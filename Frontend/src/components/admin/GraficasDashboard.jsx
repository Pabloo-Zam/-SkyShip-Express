import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function GraficasDashboard({ envios = [] }) {
  const [mostrarGraficas, setMostrarGraficas] = useState(false);
  const [mostrarInsights, setMostrarInsights] = useState(false);

  const datosPorRegion = useMemo(() => {
    const agrupado = envios.reduce((acc, envio) => {
      acc[envio.destino] = (acc[envio.destino] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(agrupado).map(([region, cantidad]) => ({
      region,
      cantidad,
    }));
  }, [envios]);

  const datosPorEstado = useMemo(() => {
    const agrupado = envios.reduce((acc, envio) => {
      acc[envio.estado] = (acc[envio.estado] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(agrupado).map(([estado, cantidad]) => ({
      estado,
      cantidad,
    }));
  }, [envios]);

  const regionTop =
    datosPorRegion.length > 0
      ? [...datosPorRegion].sort((a, b) => b.cantidad - a.cantidad)[0]
      : null;

  const estadoTop =
    datosPorEstado.length > 0
      ? [...datosPorEstado].sort((a, b) => b.cantidad - a.cantidad)[0]
      : null;

  const colores = ["#2563eb", "#f59e0b"];

  return (
    <section className="panel-desplegable">
      <div className="acciones-panel-admin">
        <button
          type="button"
          className="boton-secundario"
          onClick={() => setMostrarGraficas(!mostrarGraficas)}
        >
          {mostrarGraficas ? "Ocultar gráficas" : "Ver gráficas"}
        </button>

        <button
          type="button"
          className="boton-secundario"
          onClick={() => setMostrarInsights(!mostrarInsights)}
        >
          {mostrarInsights ? "Ocultar insights" : "Ver insights"}
        </button>
      </div>

      {mostrarGraficas && (
        <div className="grid-graficas-admin">
          <div className="tarjeta-admin grafica-admin">
            <h3>Envíos por región</h3>
            <ResponsiveContainer width="100%" height={360}>
              <BarChart
                data={datosPorRegion}
                margin={{ top: 20, right: 20, left: 10, bottom: 70 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="region"
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={70}
                />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="cantidad" radius={[8, 8, 0, 0]}>
                  {datosPorRegion.map((entry, index) => (
                    <Cell
                      key={entry.region}
                      fill={colores[index % colores.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="tarjeta-admin grafica-admin">
            <h3>Distribución por estado</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={datosPorEstado}
                  dataKey="cantidad"
                  nameKey="estado"
                  outerRadius={100}
                  label
                >
                  {datosPorEstado.map((entry, index) => (
                    <Cell
                      key={entry.estado}
                      fill={colores[index % colores.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {mostrarInsights && (
        <div className="grid-admin">
          <div className="tarjeta-admin">
            <h3>Insight principal</h3>
            <p>
              {regionTop
                ? `La región con más actividad es ${regionTop.region} con ${regionTop.cantidad} envíos registrados.`
                : "Aún no hay suficientes datos para generar insights."}
            </p>
          </div>

          <div className="tarjeta-admin">
            <h3>Estado más frecuente</h3>
            <p>
              {estadoTop
                ? `El estado más común es ${estadoTop.estado} con ${estadoTop.cantidad} envíos.`
                : "No hay datos de estados disponibles."}
            </p>
          </div>

          <div className="tarjeta-admin">
            <h3>Resumen operativo</h3>
            <p>
              Este panel permite observar rápidamente la carga operativa por región
              y el comportamiento actual de los envíos.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default GraficasDashboard;