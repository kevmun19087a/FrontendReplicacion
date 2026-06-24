import express from "express";
import path from "path";
import db from "./db.js";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🔵 SERVIR FRONTEND
app.use(express.static(path.join(__dirname, "../frontend")));

// 🔵 API
app.get("/autos", (req, res) => {
  db.query("SELECT * FROM autos", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/autos", (req, res) => {
  const { marca, modelo, anio, color, precio } = req.body;

  db.query(
    "INSERT INTO autos (marca, modelo, anio, color, precio) VALUES (?,?,?,?,?)",
    [marca, modelo, anio, color, precio],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ ok: true });
    }
  );
});

app.listen(3000, () => {
  console.log("Servidor en puerto 3000");
});