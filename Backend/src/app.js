const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const { google } = require("googleapis");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensaje: "API de SkyShip Express funcionando correctamente" });
});

app.use("/api/auth", authRoutes);

app.get("/usuarios", (req, res) => {
  const sql = `
    SELECT id, nombre_completo, correo, telefono, direccion, rol, fecha_creacion
    FROM usuarios
    ORDER BY id ASC
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener usuarios",
        error: error.message,
      });
    }
    res.json(resultados);
  });
});

app.get("/contactos", (req, res) => {
  const sql = `
    SELECT id, nombre_completo, correo, telefono, mensaje, fecha_creacion
    FROM contactos
    ORDER BY id ASC
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener contactos",
        error: error.message,
      });
    }
    res.json(resultados);
  });
});

app.post("/contactos", async (req, res) => {
  const { nombre_completo, correo, telefono, mensaje } = req.body;

  // Validaciones de campos vacíos
  if (!nombre_completo || !correo || !telefono || !mensaje) {
    return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
  }

  // Validación de nombre (solo letras y espacios)
  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!regexNombre.test(nombre_completo)) {
    return res.status(400).json({ mensaje: "El nombre no debe contener números ni caracteres especiales" });
  }

  // Validación de correo
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo)) {
    return res.status(400).json({ mensaje: "Por favor ingresa un correo válido" });
  }

  // Validación de teléfono (solo números)
  const regexTelefono = /^\d+$/;
  if (!regexTelefono.test(telefono)) {
    return res.status(400).json({ mensaje: "El teléfono solo debe contener números" });
  }

  const sql = "INSERT INTO contactos (nombre_completo, correo, telefono, mensaje) VALUES (?, ?, ?, ?)";
  
  conexion.query(sql, [nombre_completo, correo, telefono, mensaje], async (error, resultado) => {
    if (error) {
      return res.status(500).json({ mensaje: "Error al guardar en BD", error: error.message });
    }

    try {
      const auth = new google.auth.GoogleAuth({
        keyFile: "credenciales.json",
        scopes: "https://www.googleapis.com/auth/spreadsheets",
      });
      const client = await auth.getClient();
      const googleSheets = google.sheets({ version: "v4", auth: client });
      const spreadsheetId = "1snUZscxU-C9nH0femH7w20ckvHPGoR1mgjFWhRqv_Ow";

      await googleSheets.spreadsheets.values.append({
        auth,
        spreadsheetId,
        range: "Hoja 1!A:D",
        valueInputOption: "USER_ENTERED",
        resource: {
          values: [[nombre_completo, correo, telefono, mensaje]],
        },
      });

      res.status(201).json({ mensaje: "Mensaje enviado y guardado correctamente" });
    } catch (sheetError) {
      res.status(201).json({ mensaje: "Guardado en base de datos, pero hubo un error en Sheets" });
    }
  });
});

app.get("/envios", (req, res) => {
  const sql = `
    SELECT 
      e.id,
      e.codigo_guia,
      e.usuario_id,
      u.nombre_completo,
      e.destino,
      e.descripcion,
      e.estado,
      e.costo_estimado,
      e.fecha_creacion
    FROM envios e
    INNER JOIN usuarios u ON e.usuario_id = u.id
    ORDER BY e.id ASC
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener envíos",
        error: error.message,
      });
    }
    res.json(resultados);
  });
});

app.put("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nombre_completo, correo, telefono, direccion } = req.body;

  const sql = `
    UPDATE usuarios
    SET nombre_completo = ?, correo = ?, telefono = ?, direccion = ?
    WHERE id = ?
  `;

  conexion.query(
    sql,
    [nombre_completo, correo, telefono, direccion, id],
    (error, resultado) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al actualizar usuario",
          error: error.message,
        });
      }
      res.json({
        mensaje: "Usuario actualizado correctamente",
        resultado,
      });
    }
  );
});

app.put("/envios/:id", (req, res) => {
  const { id } = req.params;
  const { destino, descripcion, estado, costo_estimado } = req.body;

  const sql = `
    UPDATE envios
    SET destino = ?, descripcion = ?, estado = ?, costo_estimado = ?
    WHERE id = ?
  `;

  conexion.query(
    sql,
    [destino, descripcion, estado, costo_estimado, id],
    (error, resultado) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al actualizar envío",
          error: error.message,
        });
      }
      res.json({
        mensaje: "Envío actualizado correctamente",
        resultado,
      });
    }
  );
});

app.delete("/usuarios/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM usuarios WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al eliminar usuario",
        error: error.message,
      });
    }
    res.json({
      mensaje: "Usuario eliminado correctamente",
      resultado,
    });
  });
});

app.delete("/envios/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM envios WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al eliminar envío",
        error: error.message,
      });
    }
    res.json({
      mensaje: "Envío eliminado correctamente",
      resultado,
    });
  });
});

app.get("/envios/usuario/:usuarioId", (req, res) => {
  const { usuarioId } = req.params;

  const sql = `
    SELECT 
      id,
      codigo_guia,
      destino,
      fecha_creacion,
      estado,
      costo_estimado
    FROM envios
    WHERE usuario_id = ?
    ORDER BY fecha_creacion DESC
  `;

  conexion.query(sql, [usuarioId], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener envíos del usuario",
        error: error.message,
      });
    }
    res.json(resultados);
  });
});

app.post("/envios", (req, res) => {
  const { usuario_id, destino, descripcion, costo_estimado } = req.body;

  if (!usuario_id || !destino || !descripcion || !costo_estimado) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  const codigo_guia = `SKY-${Date.now()}`;
  const estado = "pendiente";

  const sql = `
    INSERT INTO envios (codigo_guia, usuario_id, destino, descripcion, estado, costo_estimado)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [codigo_guia, usuario_id, destino, descripcion, estado, costo_estimado],
    (error, resultado) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al crear envío",
          error: error.message,
        });
      }
      res.status(201).json({
        mensaje: "Envío creado correctamente",
        id: resultado.insertId,
        codigo_guia,
      });
    }
  );
});

module.exports = app;