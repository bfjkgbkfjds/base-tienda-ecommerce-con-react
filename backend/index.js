const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "nicolas20_2020",
  database: "tiendamangabd"
});

db.connect((err) => {
  if (err) {
    console.log("Error conectando:", err);
  } else {
    console.log("Conectado a MySQL 😎");
  }
});

// 👇 ESTA ES LA RUTA NUEVA
app.get("/mangas", (req, res) => {
  const busqueda = req.query.q;

  let sql = "SELECT * FROM mangas";
  let valores = [];

  if (busqueda) {
    sql += " WHERE titulo LIKE ?";
    valores.push(`%${busqueda}%`);
  }

  db.query(sql, valores, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.listen(3001, () => {
  console.log("Servidor corriendo en http://localhost:3001");
});