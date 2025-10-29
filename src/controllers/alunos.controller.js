import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listarAlunos = async (req, res) => {
  const alunos = await prisma.aluno.findMany();
  res.json(alunos);
};

export const criarAluno = async (req, res) => {
  console.log("REQ BODY:", req.body); // <-- linha de debug

  const { nome, email } = req.body;

  if (!nome || !email) {
    console.log("Erro: nome ou email faltando");
    return res.status(400).json({ error: "Nome e email são obrigatórios" });
  }

  try {
    const aluno = await prisma.aluno.create({ data: { nome, email } });
    console.log("Aluno criado:", aluno); // <-- linha de debug
    res.status(201).json(aluno);
  } catch (err) {
    console.log("Erro Prisma:", err.message); // <-- linha de debug
    res.status(400).json({ error: err.message });
  }
};
