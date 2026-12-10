import { Router } from "express";
import AtividadesController from "../controllers/AtividadesController.js";

const router = Router();

router.get("/", AtividadesController.listarAtividades);
router.post("/", AtividadesController.criarAtividade);

export default router;