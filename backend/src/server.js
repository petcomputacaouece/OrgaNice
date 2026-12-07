import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import usuariosRoutes from "./routes/usuariosRotas.js";
import gruposRoutes from "./routes/gruposRotas.js";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/grupos", gruposRoutes);

pool
  .query("SELECT NOW()")
  .then(() => console.log("Conectado ao PostgreSQL"))
  .catch((err) => console.error("Erro ao conectar no banco:", err.message));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));