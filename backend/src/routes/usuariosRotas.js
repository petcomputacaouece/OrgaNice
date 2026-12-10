import express from "express";
import { Router } from "express";
import bcrypt from "bcrypt";
import pool from "../db.js"
import UserController from "../controllers/UserController.js";

const router = Router()

router
    .get("/", UserController.mostrarUsuarios)
    .post("/criarUsuarios", UserController.criarUsuarios)
    .post("/login", UserController.login)
    .get("/membros", UserController.listarMembrosComDetalhes)
    .post("/vincular", UserController.vincularComissaoEAtividades);


export default router;