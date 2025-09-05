require("dotenv").config();

const express = require("express");
const pool = require("./db");

const app = express();

app.use(express.json());

const port = process.env.PORT || 3000;

//Middleware gestionar los errores
const handDbError = (res, error) => {
  console.error("Error en la base de datos: ", error);
  res.status(500).json({ error: "Error interno en el servicio" });
};

app.get("/mascotas", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM mascotas ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (error) {
    handDbError(res, error);
  }
});

//GET - BUSCADOR POR ID
app.get("/mascotas/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM mascotas WHERE id = ?", [
      id,
    ]);
    if (rows.length === 0) {
      return res
        .status(404)
        .json({ message: "La mascota no a sido encontrada" });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    handDbError(res, error);
  }
});

app.post("/mascotas", async (req, res) => {
  const { nombre, tipo, raza, color, peso, genero } = req.body;

  if ((!nombre || !tipo || !raza || !color, !peso, !genero)) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  //Insertar nuevo registro
  try {
    const [result] = await pool.query(
      "INSERT INTO mascotas (nombre, tipo, raza, color, peso, genero) VALUES (?,?,?,?,?,?)",
      [nombre, tipo, raza, color, peso, genero]
    );
    const nuevoRegistro = { id: result.insertId };
    res.status(201).json(nuevoRegistro);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "La mascota ya existe" });
    }
    handDbError(res, error);
  }
});

app.put("/mascotas/:id", async (req, res) => {
  //ID (PK) viene como parte del ENDPOINT
  const { id } = req.params;

  const { nombre, tipo, raza, color, peso, genero } = req.body;

  if (!marca || !modelo || !color || !placa) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  try {
    const [result] = await pool.query(
      "UPDATE mascotas SET nombre = ?, tipo = ?, raza = ?, color = ?, peso = ?, genero = ? WHERE id = ?",
      [nombre, tipo, raza, color, peso, genero, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Mascota no encontrado" });
    }

    return res
      .status(200)
      .json({ message: "Mascota actualizada correctamente" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "La mascota ya existe" });
    }
    handDbError(res, error);
  }
});

//DELETE (eliminación física)
app.delete("/mascotas/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query("DELETE FROM mascotas WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Mascota no encontrado para eliminar" });
    }

    return res.status(200).json({ message: "Mascota eliminado correctamente" });
  } catch (error) {
    handDbError(res, error);
  }
});

//Ejecutar
app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});
