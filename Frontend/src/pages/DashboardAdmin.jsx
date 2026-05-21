import { useEffect, useState } from "react";
import BarraNavegacion from "../components/layout/BarraNavegacion";
import PiePagina from "../components/layout/PiePagina";
import ResumenDashboard from "../components/admin/ResumenDashboard";
import TablaUsuarios from "../components/admin/TablaUsuarios";
import TablaEnviosAdmin from "../components/admin/TablaEnviosAdmin";
import {
  obtenerUsuarios,
  obtenerEnviosAdmin,
  actualizarUsuario,
  actualizarEnvio,
  eliminarUsuario,
  eliminarEnvio,
} from "../services/adminService";

function DashboardAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [envios, setEnvios] = useState([]);

  const cargarDatos = async () => {
    try {
      const usuariosData = await obtenerUsuarios();
      const enviosData = await obtenerEnviosAdmin();

      setUsuarios(Array.isArray(usuariosData) ? usuariosData : []);
      setEnvios(Array.isArray(enviosData) ? enviosData : []);
    } catch (error) {
      console.error("Error al cargar datos del panel admin:", error);
      setUsuarios([]);
      setEnvios([]);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const guardarUsuario = async (id, datos) => {
    try {
      await actualizarUsuario(id, datos);
      alert("Usuario actualizado correctamente");
      cargarDatos();
    } catch (error) {
      alert("Error al actualizar usuario");
    }
  };

  const guardarEnvio = async (id, datos) => {
    try {
      await actualizarEnvio(id, datos);
      alert("Envío actualizado correctamente");
      cargarDatos();
    } catch (error) {
      alert("Error al actualizar envío");
    }
  };

  const borrarUsuario = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este usuario?");
    if (!confirmar) return;

    try {
      await eliminarUsuario(id);
      alert("Usuario eliminado correctamente");
      cargarDatos();
    } catch (error) {
      alert("Error al eliminar usuario");
    }
  };

  const borrarEnvio = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este envío?");
    if (!confirmar) return;

    try {
      await eliminarEnvio(id);
      alert("Envío eliminado correctamente");
      cargarDatos();
    } catch (error) {
      alert("Error al eliminar envío");
    }
  };

  return (
    <>
      <BarraNavegacion />
      <main className="seccion">
        <div className="contenedor">
          <h1>Panel administrativo</h1>

          <ResumenDashboard usuarios={usuarios} envios={envios} />

          <TablaUsuarios
            usuarios={usuarios}
            onActualizar={guardarUsuario}
            onEliminar={borrarUsuario}
          />

          <TablaEnviosAdmin
            envios={envios}
            onActualizar={guardarEnvio}
            onEliminar={borrarEnvio}
          />
        </div>
      </main>
      <PiePagina />
    </>
  );
}

export default DashboardAdmin;