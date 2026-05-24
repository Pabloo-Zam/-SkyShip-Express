import { useEffect, useState } from "react";
import GraficasDashboard from "../components/admin/GraficasDashboard";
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
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalTipo, setModalTipo] = useState("exito");
  const [modalTitulo, setModalTitulo] = useState("");
  const [modalMensaje, setModalMensaje] = useState("");

  const abrirModal = (tipo, titulo, mensaje) => {
    setModalTipo(tipo);
    setModalTitulo(titulo);
    setModalMensaje(mensaje);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setModalTitulo("");
    setModalMensaje("");
  };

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
      abrirModal(
        "error",
        "Error",
        "No se pudieron cargar los datos del panel administrativo."
      );
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const guardarUsuario = async (id, datos) => {
    try {
      await actualizarUsuario(id, datos);
      abrirModal("exito", "Éxito", "Usuario actualizado correctamente.");
      cargarDatos();
    } catch (error) {
      abrirModal("error", "Error", "Error al actualizar usuario.");
    }
  };

  const guardarEnvio = async (id, datos) => {
    try {
      await actualizarEnvio(id, datos);
      abrirModal("exito", "Éxito", "Envío actualizado correctamente.");
      cargarDatos();
    } catch (error) {
      abrirModal("error", "Error", "Error al actualizar envío.");
    }
  };

  const borrarUsuario = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este usuario?");
    if (!confirmar) return;

    try {
      await eliminarUsuario(id);
      abrirModal("exito", "Éxito", "Usuario eliminado correctamente.");
      cargarDatos();
    } catch (error) {
      abrirModal("error", "Error", "Error al eliminar usuario.");
    }
  };

  const borrarEnvio = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este envío?");
    if (!confirmar) return;

    try {
      await eliminarEnvio(id);
      abrirModal("exito", "Éxito", "Envío eliminado correctamente.");
      cargarDatos();
    } catch (error) {
      abrirModal("error", "Error", "Error al eliminar envío.");
    }
  };

  return (
    <>
      <BarraNavegacion />

      {modalAbierto && (
        <div className="modal-overlay">
          <div className={`modal-mensaje ${modalTipo}`}>
            <h3>{modalTitulo}</h3>
            <p>{modalMensaje}</p>
            <button
              type="button"
              className="boton-principal"
              onClick={cerrarModal}
            >
              Aceptar
            </button>
          </div>
        </div>
      )}

      <main className="seccion">
        <div className="contenedor contenedor-admin-amplio">
          <h1>Panel administrativo</h1>

          <ResumenDashboard usuarios={usuarios} envios={envios} />
          <GraficasDashboard envios={envios} />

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