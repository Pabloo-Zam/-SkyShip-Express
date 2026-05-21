import FormularioRegistro from "../components/auth/FormularioRegistro";

function Registro() {
  return (
    <main className="pantalla-login">
      <div className="contenedor-login">
        <div className="tarjeta-login">
          <h1>SkyShip Express</h1>
          <h2>Registro</h2>
          <p className="texto-login">
            Completa tus datos para crear una cuenta.
          </p>
          <FormularioRegistro />
        </div>
      </div>
    </main>
  );
}

export default Registro;