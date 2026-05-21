const conexion = require("../config/db");

const registrarUsuario = (req, res) => {
  const { nombre, correo, telefono, direccion, password } = req.body;

  if (!nombre || !correo || !telefono || !direccion || !password) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  const verificarCorreo = "SELECT * FROM usuarios WHERE correo = ?";

  conexion.query(verificarCorreo, [correo], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al verificar el correo",
        error: error.message,
      });
    }

    if (resultados.length > 0) {
      return res.status(409).json({
        mensaje: "El correo ya está registrado",
      });
    }

    const insertarUsuario = `
      INSERT INTO usuarios (nombre_completo, correo, telefono, direccion, password, rol)
      VALUES (?, ?, ?, ?, ?, 'cliente')
    `;

    conexion.query(
      insertarUsuario,
      [nombre, correo, telefono, direccion, password],
      (error, resultado) => {
        if (error) {
          return res.status(500).json({
            mensaje: "Error al registrar usuario",
            error: error.message,
          });
        }

        res.status(201).json({
          mensaje: "Usuario registrado correctamente",
          id: resultado.insertId,
        });
      }
    );
  });
};

const loginUsuario = (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({
      mensaje: "Correo y contraseña son obligatorios",
    });
  }

  const sql = "SELECT * FROM usuarios WHERE correo = ?";

  conexion.query(sql, [correo], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al iniciar sesión",
        error: error.message,
      });
    }

    if (resultados.length === 0) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas",
      });
    }

    const usuario = resultados[0];

    if (usuario.password !== password) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas",
      });
    }

    res.json({
      mensaje: "Inicio de sesión exitoso",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre_completo,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });
  });
};

module.exports = {
  registrarUsuario,
  loginUsuario,
};