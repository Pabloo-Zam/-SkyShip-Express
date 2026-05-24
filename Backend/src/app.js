const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

function calcularCotizacion(destino, pesoKg) {
  const destinoNormalizado = destino.trim().toLowerCase();
  const peso = Number(pesoKg);

  if (destinoNormalizado === "guatemala") {
    return 25 + peso * 4;
  }

  if (destinoNormalizado === "escuintla") {
    return 35 + peso * 5;
  }

  return 45 + peso * 6;
}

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

app.post("/contactos", (req, res) => {
  const { nombre_completo, correo, telefono, mensaje } = req.body;

  if (!nombre_completo || !correo || !telefono || !mensaje) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!regexNombre.test(nombre_completo)) {
    return res.status(400).json({
      mensaje: "El nombre solo debe contener letras y espacios",
    });
  }

  const regexCorreo = /^[^\s@]+@[^\s@]+\.com$/;
  if (!regexCorreo.test(correo)) {
    return res.status(400).json({
      mensaje: "El correo debe tener un formato válido y terminar en .com",
    });
  }

  const regexTelefono = /^\d+$/;
  if (!regexTelefono.test(telefono)) {
    return res.status(400).json({
      mensaje: "El teléfono solo debe contener números",
    });
  }

  const sql =
    "INSERT INTO contactos (nombre_completo, correo, telefono, mensaje) VALUES (?, ?, ?, ?)";

  conexion.query(
    sql,
    [nombre_completo, correo, telefono, mensaje],
    (error, resultado) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al guardar contacto",
          error: error.message,
        });
      }

      res.status(201).json({
        mensaje: "Mensaje enviado correctamente",
        resultado,
      });
    }
  );
});

app.get("/envios", (req, res) => {
  const sql = `
    SELECT 
      e.id,
      e.codigo_guia,
      e.usuario_id,
      u.nombre_completo,
      e.origen,
      e.destino,
      e.descripcion,
      e.peso_kg,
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
  const { origen, destino, descripcion, peso_kg, estado } = req.body;

  if (!origen || !destino || !descripcion || !peso_kg || !estado) {
    return res.status(400).json({
      mensaje: "Todos los campos del envío son obligatorios",
    });
  }

  const peso = Number(peso_kg);
  if (Number.isNaN(peso) || peso <= 0) {
    return res.status(400).json({
      mensaje: "El peso debe ser un número mayor a 0",
    });
  }

  const costo_estimado = calcularCotizacion(destino, peso);

  const sql = `
    UPDATE envios
    SET origen = ?, destino = ?, descripcion = ?, peso_kg = ?, estado = ?, costo_estimado = ?
    WHERE id = ?
  `;

  conexion.query(
    sql,
    [origen, destino, descripcion, peso, estado, costo_estimado, id],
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
      origen,
      destino,
      descripcion,
      peso_kg,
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

app.post("/envios/cotizar", (req, res) => {
  const { destino, peso_kg } = req.body;

  if (!destino || !peso_kg) {
    return res.status(400).json({
      mensaje: "Destino y peso son obligatorios",
    });
  }

  const peso = Number(peso_kg);
  if (Number.isNaN(peso) || peso <= 0) {
    return res.status(400).json({
      mensaje: "El peso debe ser un número mayor a 0",
    });
  }

  const cotizacion = calcularCotizacion(destino, peso);

  res.json({
    destino,
    peso_kg: peso,
    costo_estimado: cotizacion,
  });
});

app.post("/envios", (req, res) => {
  const { usuario_id, origen, destino, descripcion, peso_kg, aceptar_cotizacion } = req.body;

  if (!usuario_id || !origen || !destino || !descripcion || !peso_kg) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  const peso = Number(peso_kg);
  if (Number.isNaN(peso) || peso <= 0) {
    return res.status(400).json({
      mensaje: "El peso debe ser un número mayor a 0",
    });
  }

  if (!aceptar_cotizacion) {
    return res.status(400).json({
      mensaje: "Debes aceptar la cotización para registrar el envío",
    });
  }

  const codigo_guia = `SKY-${Date.now()}`;
  const estado = "pendiente";
  const costo_estimado = calcularCotizacion(destino, peso);

  const sql = `
    INSERT INTO envios (codigo_guia, usuario_id, origen, destino, descripcion, peso_kg, estado, costo_estimado)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [codigo_guia, usuario_id, origen, destino, descripcion, peso, estado, costo_estimado],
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
        costo_estimado,
      });
    }
  );
});

module.exports = app;