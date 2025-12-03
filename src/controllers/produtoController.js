import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listarProdutos = async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      where: { empresaId: req.user.id },
      orderBy: { nome: "asc" }
    });

    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar produtos" });
  }
};

export const criarProduto = async (req, res) => {
  const { nome } = req.body;

  if (!nome) return res.status(400).json({ erro: "Nome é obrigatório." });

  try {
    const produto = await prisma.produto.create({
      data: {
        nome,
        empresaId: req.user.id
      }
    });

    res.status(201).json(produto);

  } catch (err) {
    res.status(500).json({ erro: "Erro ao criar produto" });
  }
};

export const excluirProduto = async (req, res) => {
  try {
    await prisma.produto.delete({
      where: { id: Number(req.params.id) }
    });

    res.json({ mensagem: "Produto excluído" });

  } catch (err) {
    res.status(400).json({ erro: "Erro ao excluir" });
  }
};
