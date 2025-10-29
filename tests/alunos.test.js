// tests/alunos.test.js
import request from "supertest";
 import app from "../src/server.js"; // caminho relativo para server.js
import { describe, it, expect, beforeAll } from "vitest";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// limpa tabela antes de rodar os testes
beforeAll(async () => {
  await prisma.aluno.deleteMany();
});

describe("Rotas de Alunos", () => {

  it("Deve listar alunos (GET /alunos)", async () => {
    const res = await request(app).get("/alunos");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("Deve criar um aluno (POST /alunos)", async () => {
    // gera email único para evitar erro de duplicidade
    const randomEmail = `maria${Date.now()}@email.com`;

    const res = await request(app)
      .post("/alunos")
      .send({ nome: "Maria", email: randomEmail });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.nome).toBe("Maria");
  });

});
