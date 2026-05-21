import FormularioLogin from "../components/auth/FormularioLogin";

function Login() {
  return (
    <main className="pantalla-login">
      <div className="contenedor-login">
        <div className="tarjeta-login">
          <h1>SkyShip Express</h1>
          <h2>Iniciar sesión</h2>
          <p className="texto-login">
            Ingresa con tu correo y contraseña para continuar.
          </p>
          <FormularioLogin />
        </div>
      </div>
    </main>
  );
}

export default Login;