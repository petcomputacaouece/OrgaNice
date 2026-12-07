import express from "express";
import { Router } from "express";
import bcrypt from "bcrypt";
import pool from "../db.js"
import GruposControllers from "../controllers/GruposController.js";

const router = Router()

router
    .post("/", GruposControllers.criarGrupos)


export default router;