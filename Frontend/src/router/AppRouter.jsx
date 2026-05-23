import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Inicio from "../pages/Inicio";
import Registro from "../pages/Registro";
import MisEnvios from "../pages/MisEnvios";
import NuevoEnvio from "../pages/NuevoEnvio";
import DashboardAdmin from "../pages/DashboardAdmin";
import NoEncontrado from "../pages/NoEncontrado";
import RutaProtegida from "../components/layout/RutaProtegida";
import Contacto from "../pages/Contacto";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/contacto" element={<Contacto />} />

        <Route
          path="/mis-envios"
          element={
            <RutaProtegida>
              <MisEnvios />
            </RutaProtegida>
          }
        />

        <Route
          path="/nuevo-envio"
          element={
            <RutaProtegida>
              <NuevoEnvio />
            </RutaProtegida>
          }
        />

        <Route
          path="/admin"
          element={
            <RutaProtegida soloAdmin={true}>
              <DashboardAdmin />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;