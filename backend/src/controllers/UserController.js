import bcrypt from "bcrypt";
import pool from "../db.js";

class UserController {
  static mostrarUsuarios = async (req, res) => {
    try {
      const resultado = await pool.query(
        "SELECT id, nome, email, handle, entrou_em FROM usuarios ORDER BY id"
      );

      res.status(200).json(resultado.rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao listar usuários" });
    }
  };

  static criarUsuarios = async (req, res) => {

    const { nome, email, handle, senha, codigo_grupo } = req.body ?? {};

    if (!nome || !email || !handle || !senha) {
      return res
        .status(400)
        .json({ erro: "nome, email, handle e senha são obrigatórios" });
    }

    if (senha.length < 6) {
      return res
        .status(400)
        .json({ erro: "A senha deve ter pelo menos 6 caracteres" });
    }

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      let grupo = null;
      if (codigo_grupo && codigo_grupo.trim()) {
        const resultadoGrupo = await client.query(
          "SELECT id, nome FROM grupos WHERE codigo = $1",
          [codigo_grupo.trim().toUpperCase()]
        );

        if (resultadoGrupo.rows.length === 0) {
          await client.query("ROLLBACK");
          return res.status(404).json({ erro: "Código de grupo inválido" });
        }
        grupo = resultadoGrupo.rows[0];
      }

      const senhaHash = await bcrypt.hash(senha, 10)
      const resultado = await pool.query(
        `INSERT INTO usuarios (nome, email, handle, senha_hash) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, handle, entrou_em`,
        [nome.trim(), email.trim().toLowerCase(), handle.trim().toLowerCase(), senhaHash]
      )

      const usuario = resultado.rows[0];

      if (grupo) {
        await client.query(
          `INSERT INTO grupo_membros (grupo_id, usuario_id, papel)
         VALUES ($1, $2, 'membro')`,
          [grupo.id, usuario.id]
        );
      }

      await client.query("COMMIT");
      return res.status(201).json({ usuario });
    } catch (err) {
      await client.query("ROLLBACK");

      if (err.code === "23505") {
        const campo = err.constraint?.includes("handle") ? "handle" : "e-mail";
        return res.status(409).json({ erro: `Esse ${campo} já está em uso` });
      }
      console.error(err);
      res.status(500).json({ erro: "Erro ao criar usuário" });
    } finally {
      client.release();
    }


  }

  static login = async (req, res) => {
    const { identificador, senha } = req.body ?? {};

    if (!identificador || !senha) {
      return res.status(400).json({ erro: "Informe usuário e senha" });
    }

    try {
      const valor = identificador.trim().toLowerCase();
      const resultado = await pool.query(
        `SELECT id, nome, email, handle, senha_hash
       FROM usuarios
       WHERE email = $1 OR handle = $1`,
        [valor]
      );

      const usuario = resultado.rows[0];

      if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
        return res.status(401).json({ erro: "Usuário ou senha inválidos" });
      }

      res.status(200).json({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        handle: usuario.handle,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao fazer login" });
    }
  };

  static listarMembrosComDetalhes = async (req, res) => {
    try {
      const resultado = await pool.query(`
        SELECT 
          u.id,
          u.nome AS name,
          MAX(c.id) AS comissao_id,
          COALESCE(MAX(c.nome), 'Sem comissão') AS commission,
          COALESCE(ARRAY_AGG(DISTINCT a.id) FILTER (WHERE a.id IS NOT NULL), '{}') AS atividades_ids,
          COALESCE(STRING_AGG(DISTINCT a.nome, ' / '), 'Nenhuma atividade') AS activities,
          '100%' AS presence,
          '0%' AS absence
        FROM usuarios u
        LEFT JOIN coordenacao_comissao cc ON cc.usuario_id = u.id
        LEFT JOIN comissoes c ON c.id = cc.comissao_id
        LEFT JOIN coordenacao_atividade ca ON ca.usuario_id = u.id
        LEFT JOIN atividades a ON a.id = ca.atividade_id
        GROUP BY u.id, u.nome
        ORDER BY u.nome
      `);

      return res.status(200).json(resultado.rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro ao listar membros" });
    }
  };

  static vincularComissaoEAtividades = async (req, res) => {
    const { usuario_id, comissao_id, atividades_ids } = req.body ?? {};

    if (!usuario_id) {
      return res.status(400).json({ erro: "usuario_id é obrigatório" });
    }

    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      if (comissao_id) {
        await client.query(
          `INSERT INTO coordenacao_comissao (comissao_id, usuario_id, papel)
           VALUES ($1, $2, 'membro')
           ON CONFLICT (usuario_id)
           DO UPDATE SET comissao_id = EXCLUDED.comissao_id, entrou_em = NOW()`,
          [comissao_id, usuario_id]
        );
      } else {
        await client.query(
          `DELETE FROM coordenacao_comissao WHERE usuario_id = $1`,
          [usuario_id]
        );
      }

      await client.query(
        `DELETE FROM coordenacao_atividade WHERE usuario_id = $1`,
        [usuario_id]
      );

      if (Array.isArray(atividades_ids) && atividades_ids.length > 0) {
        for (const ativId of atividades_ids) {
          await client.query(
            `INSERT INTO coordenacao_atividade (atividade_id, usuario_id, papel)
             VALUES ($1, $2, 'membro')
             ON CONFLICT (atividade_id, usuario_id) DO NOTHING`,
            [ativId, usuario_id]
          );
        }
      }

      await client.query("COMMIT");
      return res.status(200).json({ mensagem: "Membro atualizado com sucesso!" });
    } catch (err) {
      await client.query("ROLLBACK");

      if (err.code === "23503") {
        return res.status(400).json({ erro: "Usuário, comissão ou atividade inválida" });
      }

      console.error(err);
      return res.status(500).json({ erro: "Erro ao atualizar membro" });
    } finally {
      client.release();
    }
  };

}

export default UserController;