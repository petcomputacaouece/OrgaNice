import pool from "../db.js";

class AtividadesController {
    static async listarAtividades(req, res) {
        try {
            const { grupo_id } = req.query;
            let result;

            if (grupo_id) {
                result = await pool.query(
                    "SELECT * FROM atividades WHERE grupo_id = $1 ORDER BY id",
                    [grupo_id]
                );
            } else {
                result = await pool.query("SELECT * FROM atividades ORDER BY id");
            }

            return res.status(200).json(result.rows);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ erro: "Erro ao listar atividades" });
        }
    }

    static async criarAtividade(req, res) {
        const { nome, grupo_id, descricao, usuario_id } = req.body;

        if (!nome || !grupo_id || !usuario_id) {
            return res
                .status(400)
                .json({ erro: "Nome, grupo_id e usuario_id são obrigatórios" });
        }

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const atividadeResult = await client.query(
                `INSERT INTO atividades (nome, grupo_id, descricao)
                 VALUES ($1, $2, $3)
                 RETURNING id, nome, grupo_id, descricao`,
                [nome, grupo_id, descricao || null]
            );

            const atividade = atividadeResult.rows[0];

            await client.query(
                `INSERT INTO coordenacao_atividade (atividade_id, usuario_id, papel)
                 VALUES ($1, $2, 'coordenador')`,
                [atividade.id, usuario_id]
            );

            await client.query("COMMIT");

            return res.status(201).json({ atividade });
        } catch (err) {
            await client.query("ROLLBACK");

            if (err.code === "23503") {
                return res.status(400).json({ erro: "Grupo ou usuário não encontrado" });
            }

            console.error(err);
            return res.status(500).json({ erro: "Erro ao criar atividade" });
        } finally {
            client.release();
        }
    }
}

export default AtividadesController;