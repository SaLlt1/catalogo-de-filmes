// 🎯 TODO 1: Criar API de filmes (JSON)
import { Router } from "express";
import { readFileSync, writeFileSync } from "fs";
export const apiRoutes = Router();

interface Filme { id:number; titulo:string; diretor:string; ano:number; genero:string; nota:number; }
function carregar(): Filme[] { return JSON.parse(readFileSync("dados/filmes.json","utf-8")); }
function salvar(f: Filme[]) { writeFileSync("dados/filmes.json", JSON.stringify(f,null,2)); }

// ✅ TODO 2: GET /api/filmes — listar (com filtro ?genero=ficção)
apiRoutes.get("/api/filmes", (req, res) => {
  const { genero } = req.query;
  let filmes = carregar();

  if (genero && genero !== "todos") {
    filmes = filmes.filter((f) => f.genero === genero);
  }

  res.json({ sucesso: true, dados: filmes, total: filmes.length });
});

// ✅ TODO 3: POST /api/filmes — criar
// Validar: titulo obrigatório, nota 0-10
apiRoutes.post("/api/filmes", (req, res) => {
  const { titulo, diretor, ano, genero, nota } = req.body;

  if (!titulo || String(titulo).trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O título é obrigatório." });
  }

  const notaNum = Number(nota);
  if (Number.isNaN(notaNum) || notaNum < 0 || notaNum > 10) {
    return res.status(400).json({ sucesso: false, erro: "A nota deve estar entre 0 e 10." });
  }

  const filmes = carregar();
  const novo: Filme = {
    id: filmes.length > 0 ? Math.max(...filmes.map((f) => f.id)) + 1 : 1,
    titulo: String(titulo).trim(),
    diretor: diretor ? String(diretor).trim() : "",
    ano: Number(ano),
    genero: genero || "ficção",
    nota: notaNum,
  };

  filmes.push(novo);
  salvar(filmes);

  res.status(201).json({ sucesso: true, dados: novo });
});

// ✅ TODO 4: DELETE /api/filmes/:id — remover
apiRoutes.delete("/api/filmes/:id", (req, res) => {
  const id = Number(req.params.id);
  const filmes = carregar();
  const existe = filmes.some((f) => f.id === id);

  if (!existe) {
    return res.status(404).json({ sucesso: false, erro: "Filme não encontrado." });
  }

  const restantes = filmes.filter((f) => f.id !== id);
  salvar(restantes);

  res.json({ sucesso: true });
});

