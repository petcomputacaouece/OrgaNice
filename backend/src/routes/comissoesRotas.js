import { Router } from "express";
import ComissoesController from "../controllers/ComissoesController.js";

const router = Router();

router.get("/", ComissoesController.listarComissoes);
router.post("/", ComissoesController.criarComissao);

export default router;
