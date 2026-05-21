import { useEffect, useState } from "react";
import BarraNavegacion from "../components/layout/BarraNavegacion";
import PiePagina from "../components/layout/PiePagina";
import TablaEnvios from "../components/envios/TablaEnvios";
import useAuth from "../hooks/useAuth";
import { obtenerEnviosPorUsuario } from "../services/envioService";

function MisEnvios() {
  const { usuario } = useAuth();
  const [envios, setEnvios] = useState([]);

  useEffect(() => {
    const cargarEnvios = async () => {
      try {
        if (usuario?.id) {
          const data = await obtenerEnviosPorUsuario(usuario.id);
          setEnvios(data);
        }
      } catch (error) {
        console.error("Error al cargar envíos:", error);
      }
    };

    cargarEnvios();
  }, [usuario]);

  return (
    <>
      <BarraNavegacion />
      <main className="seccion">
        <div className="contenedor">
          <h1>Mis envíos</h1>
          <TablaEnvios envios={envios} />
        </div>
      </main>
      <PiePagina />
    </>
  );
}

export default MisEnvios;