// server.js
const express = require("express");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const app = express();

app.use(express.json());

// rota para criar aluno
app.post("/alunos", async (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ error: "Nome e email são obrigatórios" });
  }

  try {
    const aluno = await prisma.aluno.create({
      data: { nome, email },
    });
    res.status(201).json(aluno);
  } catch (error) {
    console.log("Erro Prisma:", error.message); // debug
    res.status(400).json({ error: error.message });
  }
});

// rota para listar alunos
app.get("/alunos", async (req, res) => {
  const alunos = await prisma.aluno.findMany();
  res.json(alunos);
});

// inicia servidor se não estiver sendo importado para testes
if (require.main === module) {
  app.listen(3333, () => console.log("Servidor rodando na porta 3333"));
}

module.exports = app; // exporta para testes
