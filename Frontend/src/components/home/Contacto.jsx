import * as Sentry from "@sentry/react";
import { useState } from "react";

function Contacto() {
  const [formData, setFormData] = useState({
    nombre_completo: "",
    correo: "",
    telefono: "",
    mensaje: ""
  });
  const [status, setStatus] = useState("");
  const [tipoStatus, setTipoStatus] = useState(""); 

  // NUEVA PALETA DE COLORES "HUMANA"
  const COLORES = {
    primario: "#14B8A6", // Teal vibrante
    primarioHover: "#0D9488",
    contraste: "#D97706", // Terracota
    fondoPagina: "#FDFCFB", // Blanco Hueso cálido
    fondoTarjeta: "#FFFFFF",
    borde: "#E5E7EB",
    textoPrincipal: "#1F2937", // Carbón
    textoSecundario: "#4B5563",
    inputFondo: "#F9FAFB",
    successBg: "#ECFDF5",
    successText: "#065F46",
    errorBg: "#FEF2F2",
    errorText: "#991B1B"
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status) {
      setStatus("");
      setTipoStatus("");
    }
  };

  const validarDatos = () => {
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^\d+$/;

    if (!regexNombre.test(formData.nombre_completo)) {
      return "Validacion: El Nombre solo permite letras y espacios.";
    }
    if (!regexCorreo.test(formData.correo)) {
      return "Validacion: Correo invalido. Asegurate de incluir @ y un dominio (.com, .gt, etc.).";
    }
    if (!regexTelefono.test(formData.telefono)) {
      return "Validacion: El Telefono solo permite numeros.";
    }
    if (formData.mensaje.length < 5) {
      return "Validacion: El Mensaje debe ser mas descriptivo.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errorValidacion = validarDatos();
    if (errorValidacion) {
      setStatus(errorValidacion);
      setTipoStatus("error");
      return;
    }

    setStatus("Enviando tu mensaje...");
    setTipoStatus("cargando");

    try {
      const response = await fetch("http://localhost:4000/contactos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("Exito: " + data.mensaje);
        setTipoStatus("exito");
        setFormData({ nombre_completo: "", correo: "", telefono: "", mensaje: "" });
      } else {
        setStatus("Error del servidor: " + data.mensaje);
        setTipoStatus("error");
      }
    } catch (error) {
      Sentry.captureException(error);
      setStatus("Error: No se pudo conectar al servidor. Revisa que el backend este encendido.");
      setTipoStatus("error");
    }
  };

  const probarMonitoreo = () => {
    try {
      throw new Error("Error de prueba enviado desde el frontend de SkyShip Express");
    } catch (error) {
      Sentry.captureException(error);
      alert("Evento enviado a Sentry correctamente");
    }
  };

  // Estilos dinamicos para las alertas (SIN EMOJIS)
  const getStatusStyle = () => {
    if (tipoStatus === "error") return { backgroundColor: COLORES.errorBg, color: COLORES.errorText, border: `1px solid ${COLORES.errorText}` };
    if (tipoStatus === "exito") return { backgroundColor: COLORES.successBg, color: COLORES.successText, border: `1px solid ${COLORES.successText}` };
    return { backgroundColor: "#E0F2FE", color: "#075985", border: "1px solid #7DD3FC" }; // Cargando (Azul suave)
  };

  return (
    <section className="seccion seccion-clara" style={{ padding: "80px 20px", backgroundColor: COLORES.fondoPagina, fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      <div className="contenedor" style={{ maxWidth: "650px", margin: "0 auto" }}>
        
        {/* TITULO CON ESTEROIDES */}
        <h2 style={{ 
          textAlign: "center", 
          color: COLORES.textoPrincipal, 
          fontSize: "3rem", 
          marginBottom: "15px", 
          fontWeight: "900", 
          letterSpacing: "-0.05em",
          background: `linear-gradient(135deg, ${COLORES.textoPrincipal} 0%, ${COLORES.primario} 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Hablemos
        </h2>
        <p style={{ textAlign: "center", color: COLORES.textoSecundario, fontSize: "1.1rem", marginBottom: "40px", fontWeight: "500", maxWidth: "400px", margin: "0 auto 40px auto" }}>
          Llená el formulario y nos pondremos en contacto contigo lo antes posible.
        </p>

        {/* TARJETA DEL FORMULARIO CON ESTEROIDES */}
        <form 
          className="formulario-contacto" 
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "25px",
            background: COLORES.fondoTarjeta,
            padding: "50px",
            borderRadius: "24px",
            boxShadow: "0 25px 50px -12px rgba(20, 184, 166, 0.1)", // Sombra Teal sutil
            border: `1px solid ${COLORES.borde}`,
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Decoracion Terracota para el look "Humano" */}
          <div style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "5px", backgroundColor: COLORES.contraste }}></div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{ fontSize: "15px", fontWeight: "700", color: COLORES.textoPrincipal, letterSpacing: "-0.01em" }}>Nombre completo</label>
            <input 
              type="text" 
              name="nombre_completo" 
              value={formData.nombre_completo} 
              onChange={handleChange} 
              placeholder="Ej: Daniel Paz" 
              required 
              style={{ width: "100%", padding: "16px", borderRadius: "12px", border: `2px solid ${COLORES.borde}`, fontSize: "16px", backgroundColor: COLORES.inputFondo, color: COLORES.textoPrincipal, transition: "all 0.2s", boxSizing: "border-box", outline: "none" }}
              onFocus={(e) => { e.target.style.borderColor = COLORES.primario; e.target.style.backgroundColor = "#FFFFFF"; e.target.style.boxShadow = `0 0 0 4px rgba(20, 184, 166, 0.1)`; }}
              onBlur={(e) => { e.target.style.borderColor = COLORES.borde; e.target.style.backgroundColor = COLORES.inputFondo; e.target.style.boxShadow = "none"; }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{ fontSize: "15px", fontWeight: "700", color: COLORES.textoPrincipal, letterSpacing: "-0.01em" }}>Correo electronico</label>
            <input 
              type="email" 
              name="correo" 
              value={formData.correo} 
              onChange={handleChange} 
              placeholder="Ej: daniel@correo.com" 
              required 
              style={{ width: "100%", padding: "16px", borderRadius: "12px", border: `2px solid ${COLORES.borde}`, fontSize: "16px", backgroundColor: COLORES.inputFondo, color: COLORES.textoPrincipal, transition: "all 0.2s", boxSizing: "border-box", outline: "none" }}
              onFocus={(e) => { e.target.style.borderColor = COLORES.primario; e.target.style.backgroundColor = "#FFFFFF"; e.target.style.boxShadow = `0 0 0 4px rgba(20, 184, 166, 0.1)`; }}
              onBlur={(e) => { e.target.style.borderColor = COLORES.borde; e.target.style.backgroundColor = COLORES.inputFondo; e.target.style.boxShadow = "none"; }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{ fontSize: "15px", fontWeight: "700", color: COLORES.textoPrincipal, letterSpacing: "-0.01em" }}>Telefono</label>
            <input 
              type="text" 
              name="telefono" 
              value={formData.telefono} 
              onChange={handleChange} 
              placeholder="Ej: 55107695" 
              required 
              style={{ width: "100%", padding: "16px", borderRadius: "12px", border: `2px solid ${COLORES.borde}`, fontSize: "16px", backgroundColor: COLORES.inputFondo, color: COLORES.textoPrincipal, transition: "all 0.2s", boxSizing: "border-box", outline: "none" }}
              onFocus={(e) => { e.target.style.borderColor = COLORES.primario; e.target.style.backgroundColor = "#FFFFFF"; e.target.style.boxShadow = `0 0 0 4px rgba(20, 184, 166, 0.1)`; }}
              onBlur={(e) => { e.target.style.borderColor = COLORES.borde; e.target.style.backgroundColor = COLORES.inputFondo; e.target.style.boxShadow = "none"; }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{ fontSize: "15px", fontWeight: "700", color: COLORES.textoPrincipal, letterSpacing: "-0.01em" }}>Mensaje</label>
            <textarea 
              name="mensaje" 
              rows="5" 
              value={formData.mensaje} 
              onChange={handleChange} 
              placeholder="Escribe los detalles de tu consulta aqui..." 
              required
              style={{ width: "100%", padding: "16px", borderRadius: "12px", border: `2px solid ${COLORES.borde}`, fontSize: "16px", backgroundColor: COLORES.inputFondo, color: COLORES.textoPrincipal, resize: "vertical", transition: "all 0.2s", boxSizing: "border-box", outline: "none", minHeight: "120px" }}
              onFocus={(e) => { e.target.style.borderColor = COLORES.primario; e.target.style.backgroundColor = "#FFFFFF"; e.target.style.boxShadow = `0 0 0 4px rgba(20, 184, 166, 0.1)`; }}
              onBlur={(e) => { e.target.style.borderColor = COLORES.borde; e.target.style.backgroundColor = COLORES.inputFondo; e.target.style.boxShadow = "none"; }}
            ></textarea>
          </div>
          
          {status && (
            <div style={{ 
              marginTop: "5px", 
              padding: "16px", 
              borderRadius: "10px", 
              fontWeight: "700",
              textAlign: "center",
              fontSize: "15px",
              letterSpacing: "-0.01em",
              ...getStatusStyle()
            }}>
              {status}
            </div>
          )}

          {/* BOTON CON ESTEROIDES (CAMBIA DE COLOR CON HOVER) */}
          <button 
            type="submit" 
            disabled={tipoStatus === "cargando"}
            style={{ 
              backgroundColor: tipoStatus === "cargando" ? "#9CA3AF" : COLORES.primario, 
              color: "white", 
              padding: "18px", 
              borderRadius: "12px", 
              border: "none", 
              fontWeight: "800", 
              fontSize: "18px", 
              cursor: tipoStatus === "cargando" ? "not-allowed" : "pointer", 
              marginTop: "15px",
              boxShadow: tipoStatus === "cargando" ? "none" : `0 10px 15px -3px rgba(20, 184, 166, 0.3)`,
              transition: "all 0.3s ease-in-out",
              letterSpacing: "-0.02em"
            }}
            onMouseOver={(e) => { if(tipoStatus !== "cargando") e.target.style.backgroundColor = COLORES.primarioHover; e.target.style.transform = "translateY(-2px)"; }}
            onMouseOut={(e) => { if(tipoStatus !== "cargando") e.target.style.backgroundColor = COLORES.primario; e.target.style.transform = "translateY(0px)"; }}
          >
            {tipoStatus === "cargando" ? "Procesando envío..." : "Enviar Mensaje Directo"}
          </button>
        </form>

        {/* Boton de Sentry discreto */}
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <button
            type="button"
            onClick={probarMonitoreo}
            style={{
              backgroundColor: "transparent",
              color: COLORES.textoSecundario,
              border: `1px solid ${COLORES.borde}`,
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "14px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => { e.target.style.backgroundColor = "#F3F4F6"; e.target.style.color = COLORES.textoPrincipal; }}
            onMouseOut={(e) => { e.target.style.backgroundColor = "transparent"; e.target.style.color = COLORES.textoSecundario; }}
          >
            Sistema de Monitoreo Sentry (Prueba de Error)
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contacto;