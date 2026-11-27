/* =========================================================
   PORTFÓLIO - JAVASCRIPT
   Duas funções simples:
   1) Preencher o ano do rodapé automaticamente
   2) Pesquisa que filtra as seções e cartões da página
   ========================================================= */

/* ---------- 1) ANO AUTOMÁTICO NO RODAPÉ ---------- */
document.getElementById("anoAtual").textContent = new Date().getFullYear();

/* ---------- 2) BARRA DE PESQUISA ----------
   Ao digitar, escondemos as seções/cartões que não contêm o texto.
   Para pesquisar em outros elementos, adicione o seletor na lista
   "itensPesquisaveis". */
const campoPesquisa = document.getElementById("campoPesquisa");
const formPesquisa  = document.getElementById("formPesquisa");
const itensPesquisaveis = document.querySelectorAll(".secao, .cartao");

campoPesquisa.addEventListener("input", function () {
  const termo = campoPesquisa.value.trim().toLowerCase();

  itensPesquisaveis.forEach(function (item) {
    const combina = item.textContent.toLowerCase().includes(termo);
    // Se não há termo, mostra tudo; se há, esconde quem não combina
    item.classList.toggle("oculto", termo !== "" && !combina);
  });
});

// Evita recarregar a página ao apertar Enter na pesquisa
formPesquisa.addEventListener("submit", function (evento) {
  evento.preventDefault();
});

/* ---------- 3) MENU: marca o botão da seção visível (opcional) ----------
   Apague este bloco se não quiser o destaque automático no menu. */
const secoes = document.querySelectorAll("section[id]");
const links  = document.querySelectorAll(".barra-topo .nav-link");

window.addEventListener("scroll", function () {
  let atual = "inicio";
  secoes.forEach(function (secao) {
    if (window.scrollY >= secao.offsetTop - 150) atual = secao.id;
  });
  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + atual);
  });
});