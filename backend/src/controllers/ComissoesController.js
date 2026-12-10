import pool from "../db.js";

class ComissoesController {
    static async listarComissoes(req, res) {
        try {
            const { grupo_id } = req.query;
            let result;

            if (grupo_id) {
                result = await pool.query(
                    "SELECT * FROM comissoes WHERE grupo_id = $1 ORDER BY id",
                    [grupo_id]
                );
            } else {
                result = await pool.query("SELECT * FROM comissoes ORDER BY id");
            }

            return res.status(200).json(result.rows);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ erro: "Erro ao listar comissões" });
        }
    }

    static async criarComissao(req, res) {
        const { nome, grupo_id, descricao, usuario_id } = req.body;

        if (!nome || !grupo_id || !usuario_id) {
            return res
                .status(400)
                .json({ erro: "Nome, grupo_id e usuario_id são obrigatórios" });
        }

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const comissaoResult = await client.query(
                `INSERT INTO comissoes (nome, grupo_id, descricao)
                 VALUES ($1, $2, $3)
                 RETURNING id, nome, grupo_id, descricao`,
                [nome, grupo_id, descricao || null]
            );

            const comissao = comissaoResult.rows[0];

            // Se o usuário já estiver em outra comissão, substitui pela nova automaticamente
            await client.query(
                `INSERT INTO coordenacao_comissao (comissao_id, usuario_id, papel)
                 VALUES ($1, $2, 'coordenador')
                 ON CONFLICT (usuario_id)
                 DO UPDATE SET 
                    comissao_id = EXCLUDED.comissao_id,
                    papel = EXCLUDED.papel,
                    entrou_em = NOW()`,
                [comissao.id, usuario_id]
            );

            await client.query("COMMIT");

            return res.status(201).json({ comissao });
        } catch (err) {
            await client.query("ROLLBACK");

            if (err.code === "23503") {
                return res.status(400).json({ erro: "Grupo ou usuário não encontrado" });
            }

            console.error(err);
            return res.status(500).json({ erro: "Erro ao criar comissão" });
        } finally {
            client.release();
        }
    }
}

export default ComissoesController;