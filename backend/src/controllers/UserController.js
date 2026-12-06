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

    const { nome, email, handle, senha } = req.body ?? {};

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

    try {
      const senhaHash = await bcrypt.hash(senha, 10)
      const resultado = await pool.query(
        `INSERT INTO usuarios (nome, email, handle, senha_hash) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, handle, entrou_em`,
        [nome.trim(), email.trim().toLowerCase(), handle.trim().toLowerCase(), senhaHash]
      )

      res.status(201).json(resultado.rows[0]);
    } catch (err) {
      if (err.code === "23505") {
        const campo = err.constraint?.includes("handle") ? "handle" : "e-mail";
        return res.status(409).json({ erro: `Esse ${campo} já está em uso` });
      }
      console.error(err);
      res.status(500).json({ erro: "Erro ao criar usuário" });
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

}

export default UserController;