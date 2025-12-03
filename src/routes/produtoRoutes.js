import { Router } from "express";
import auth from "../middlewares/authMiddleware.js";
import { listarProdutos, criarProduto, excluirProduto } from "../controllers/produtoController.js";

const router = Router();

router.get("/", auth, listarProdutos);
router.post("/", auth, criarProduto);
router.delete("/:id", auth, excluirProduto);

export default router;