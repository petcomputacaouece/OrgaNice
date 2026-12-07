import crypto from "crypto";
import pool from "../db.js";

class GruposController {
    static criarGrupos = async (req, res) => {
        const { nome, usuario_id } = req.body ?? {};

        if (!nome || !nome.trim() || !usuario_id) {
            return res
                .status(400)
                .json({ erro: "nome e usuario_id são obrigatórios" });
        }

        const codigo = crypto.randomBytes(3).toString("hex").toUpperCase();
        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const grupo = await client.query(
                `INSERT INTO grupos (nome, codigo)
                 VALUES ($1, $2)
                 RETURNING id, nome, codigo`,
                [nome.trim(), codigo]
            );

            await client.query(
                `INSERT INTO grupo_membros (grupo_id, usuario_id, papel)
                 VALUES ($1, $2, 'admin')`,
                [grupo.rows[0].id, usuario_id]
            );

            await client.query("COMMIT");

            return res.status(201).json(grupo.rows[0]);

        } catch (err) {
            await client.query("ROLLBACK");

            if (err.code === "23503") {
                return res.status(404).json({ erro: "Usuário não existe" });
            }

            console.error(err);

            return res.status(500).json({ erro: "Erro ao criar grupo" });

        } finally {
            client.release();
        }
    };
}

export default GruposController;