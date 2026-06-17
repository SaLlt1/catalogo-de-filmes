// ============================================================
// Estado da aplicação: guarda o filtro de gênero e o termo de
// busca atuais, para reaplicar sempre que a lista é recarregada
// ============================================================
let generoAtual = "todos";
let termoBusca = "";

// ============================================================
// ✅ TODO 7: fetch GET — carregarFilmes(genero)
// Chama /api/filmes?genero=... → exibirFilmes(json.dados)
// ============================================================
async function carregarFilmes(genero = "todos") {
  generoAtual = genero;

  const loading = document.getElementById("loading");
  const lista = document.getElementById("lista");
  loading.style.display = "block"; // 🚀 Desafio: mostra o loading

  try {
    const params = new URLSearchParams();
    if (genero && genero !== "todos") params.append("genero", genero);

    const resposta = await fetch(`/api/filmes?${params.toString()}`);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }

    const json = await resposta.json();
    let filmes = json.dados;

    // 🚀 Desafio: aplica a busca por título (em cima do filtro de gênero)
    if (termoBusca.trim() !== "") {
      const termo = termoBusca.toLowerCase();
      filmes = filmes.filter((f) => f.titulo.toLowerCase().includes(termo));
    }

    exibirFilmes(filmes);
    exibirTotal(filmes.length);
  } catch (erro) {
    console.error("Erro ao carregar filmes:", erro);
    lista.innerHTML = `<div class="erro">❌ Não foi possível carregar os filmes. Tente novamente.</div>`;
  } finally {
    loading.style.display = "none"; // 🚀 Desafio: esconde o loading
  }
}

// ============================================================
// ✅ TODO 8: Exibir filmes no DOM
// document.getElementById("lista").innerHTML = filmes.map(...)
// ============================================================
function exibirFilmes(filmes) {
  const lista = document.getElementById("lista");

  if (!filmes || filmes.length === 0) {
    lista.innerHTML = `<div class="vazio">🎬 Nenhum filme encontrado.</div>`;
    return;
  }

  lista.innerHTML = filmes
    .map(
      (filme) => `
    <div class="item-card">
      <h3>${filme.titulo}</h3>
      <div class="cat">${filme.diretor} • ${filme.ano}</div>
      <div class="cat">${filme.genero}</div>
      <div class="preco">⭐ ${filme.nota}</div>
      <button onclick="deletar(${filme.id})">Remover</button>
    </div>
  `
    )
    .join("");
}

function exibirTotal(total) {
  document.getElementById("total").textContent = total;
}

// ============================================================
// ✅ TODO 9: fetch POST — criarFilme(event)
// event.preventDefault() + method POST + headers + body
// ============================================================
async function criarFilme(event) {
  event.preventDefault();

  const novoFilme = {
    titulo: document.getElementById("inp-titulo").value,
    diretor: document.getElementById("inp-diretor").value,
    ano: document.getElementById("inp-ano").value,
    genero: document.getElementById("inp-genero").value,
    nota: document.getElementById("inp-nota").value,
  };

  try {
    const resposta = await fetch("/api/filmes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoFilme),
    });

    if (!resposta.ok) {
      const erroJson = await resposta.json();
      throw new Error(erroJson.erro || "Não foi possível cadastrar o filme.");
    }

    document.getElementById("form-filme").reset(); // limpa o formulário
    await carregarFilmes(generoAtual);
  } catch (erro) {
    console.error("Erro ao criar filme:", erro);
    alert(erro.message);
  }
}

// ============================================================
// ✅ TODO 10: fetch DELETE — deletar(id)
// ============================================================
async function deletar(id) {
  try {
    const resposta = await fetch(`/api/filmes/${id}`, { method: "DELETE" });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }

    await carregarFilmes(generoAtual);
  } catch (erro) {
    console.error("Erro ao remover filme:", erro);
    alert("Não foi possível remover o filme.");
  }
}

// ============================================================
// ✅ TODO 11: filtrar por gênero
// ============================================================
function filtrar() {
  const genero = document.getElementById("filtro-genero").value;
  carregarFilmes(genero);
}

// ============================================================
// 🚀 Desafio extra: busca por título com debounce (300ms)
// ============================================================
let debounceTimer = null;
function buscar(valor) {
  termoBusca = valor;
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    carregarFilmes(generoAtual);
  }, 300);
}

// Carregar ao abrir a página
carregarFilmes();
