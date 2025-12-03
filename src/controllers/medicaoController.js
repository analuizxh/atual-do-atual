import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/* ============================================================
   LISTAR TODAS AS MEDIÇÕES
   ============================================================ */
export async function listarMedicoes(req, res) {
  try {
    const empresaId = req.user?.empresaId;

    const medicoes = await prisma.medicao.findMany({
      where: empresaId ? { empresaId } : {},
      include: {
        cliente: true,
        endereco: true
      },
      orderBy: { id: "desc" }
    });

    res.json(medicoes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao listar medições" });
  }
}

/* ============================================================
   LISTAR APENAS MEDIÇÕES PENDENTES
   ============================================================ */
export async function listarPendentes(req, res) {
  try {
    const empresaId = req.user?.empresaId;

    const medicoes = await prisma.medicao.findMany({
      where: {
        status: "pendente",
        ...(empresaId ? { empresaId } : {})
      },
      include: {
        cliente: true,
        endereco: true
      },
      orderBy: { id: "desc" }
    });

    res.json(medicoes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao listar medições pendentes" });
  }
}

/* ============================================================
   LISTAR APENAS MEDIÇÕES CONCLUÍDAS
   ============================================================ */
export async function listarConcluidas(req, res) {
  try {
    const empresaId = req.user?.empresaId;

    const medicoes = await prisma.medicao.findMany({
      where: {
        status: "concluída",
        ...(empresaId ? { empresaId } : {})
      },
      include: {
        cliente: true,
        endereco: true
      },
      orderBy: { id: "desc" }
    });

    res.json(medicoes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao listar medições concluídas" });
  }
}

/* ============================================================
   CRIAR MEDIÇÃO
   ============================================================ */
export const criarMedicao = async (req, res) => {
  try {
    const { clienteId, enderecoId, dataAgendada, descricao } = req.body;

    if (!clienteId || !enderecoId || !dataAgendada) {
      return res.status(400).json({ erro: "Preencha todos os campos obrigatórios." });
    }

    const empresaId = req.user?.empresaId;

    const medicao = await prisma.medicao.create({
      data: {
        clienteId: Number(clienteId),
        enderecoId: Number(enderecoId),
        dataAgendada: new Date(dataAgendada),
        descricao,
        status: "pendente",
        empresaId
      }
    });

    return res.status(201).json(medicao);

  } catch (err) {
    console.error("Erro ao cadastrar medição:", err);
    res.status(500).json({ erro: "Erro ao criar medição" });
  }
};

/* ============================================================
   ATUALIZAR STATUS
   ============================================================ */
export async function atualizarStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ erro: "Informe o status" });
  }

  try {
    const medicao = await prisma.medicao.update({
      where: { id: Number(id) },
      data: { status }
    });

    res.json(medicao);

  } catch (err) {
    console.error("Erro ao atualizar status:", err);
    res.status(400).json({ erro: "Erro ao atualizar status" });
  }
}

/* ============================================================
   CONCLUIR MEDIÇÃO
   ============================================================ */
export async function concluirMedicao(req, res) {
  const { id } = req.params;
  const { largura, altura, observacao } = req.body;

  try {
    const medicao = await prisma.medicao.update({
      where: { id: Number(id) },
      data: {
        largura: largura ? Number(largura) : null,
        altura: altura ? Number(altura) : null,
        observacao: observacao || undefined,
        status: "concluída"
      }
    });

    res.json(medicao);

  } catch (err) {
    console.error("Erro ao concluir medição:", err);
    res.status(400).json({ erro: "Erro ao concluir medição" });
  }
}

/* ============================================================
   EXCLUIR MEDIÇÃO
   ============================================================ */
export async function excluirMedicao(req, res) {
  const { id } = req.params;

  try {
    await prisma.medicao.delete({
      where: { id: Number(id) }
    });

    res.json({ mensagem: "Medição excluída com sucesso" });

  } catch (err) {
    console.error("Erro ao excluir medição:", err);
    res.status(400).json({ erro: "Erro ao excluir medição" });
  }
}