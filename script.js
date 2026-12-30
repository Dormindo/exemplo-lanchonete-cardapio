"use strict";

/*
  Cardápio digital demonstrativo — dados 100% fictícios.
  Para usar com um cliente real, troque:
  1) WHATSAPP_NUMERO pelo número real (DDI + DDD + número, só dígitos);
  2) os itens, descrições e preços da lista ITENS abaixo.
*/
const WHATSAPP_NUMERO = "5500000000000"; // placeholder fictício

const ITENS = [
  { id: "classico-da-casa", nome: "Clássico da Casa", categoria: "Lanches", preco: 24.9, emoji: "🍔", descricao: "Pão brioche, hambúrguer bovino fictício de 150 g, queijo, alface, tomate e molho da casa." },
  { id: "bacon-crocante", nome: "Bacon Crocante", categoria: "Lanches", preco: 29.9, emoji: "🥓", descricao: "Hambúrguer, bacon crocante, queijo cheddar fictício, cebola caramelizada e maionese defumada." },
  { id: "frango-crocante", nome: "Frango Crocante", categoria: "Lanches", preco: 26.5, emoji: "🍗", descricao: "Filé de frango empanado, queijo, alface americana e molho de ervas no pão macio." },
  { id: "veggie-da-horta", nome: "Veggie da Horta", categoria: "Lanches", preco: 25.9, emoji: "🥬", descricao: "Hambúrguer vegetal fictício, queijo, rúcula, tomate e maionese de alho." },
  { id: "batata-rustica", nome: "Batata Rústica", categoria: "Acompanhamentos", preco: 16.9, emoji: "🍟", descricao: "Batatas rústicas com páprica e alecrim, acompanhadas de molho à escolha." },
  { id: "aneis-de-cebola", nome: "Anéis de Cebola", categoria: "Acompanhamentos", preco: 15.5, emoji: "🧅", descricao: "Anéis de cebola empanados e crocantes, porção fictícia para compartilhar." },
  { id: "nuggets-da-casa", nome: "Nuggets da Casa", categoria: "Acompanhamentos", preco: 18.9, emoji: "🍖", descricao: "Oito unidades fictícias de frango empanado com molho barbecue." },
  { id: "suco-natural", nome: "Suco Natural do Dia", categoria: "Bebidas", preco: 9.9, emoji: "🍊", descricao: "Suco natural fictício de 400 ml. Pergunte o sabor do dia no atendimento." },
  { id: "refrigerante-lata", nome: "Refrigerante Lata", categoria: "Bebidas", preco: 6.5, emoji: "🥤", descricao: "Lata fictícia de 350 ml, gelada. Sabores conforme disponibilidade." },
  { id: "agua-mineral", nome: "Água Mineral", categoria: "Bebidas", preco: 4.5, emoji: "💧", descricao: "Garrafa fictícia de 500 ml, com ou sem gás." },
  { id: "milkshake", nome: "Milkshake de Chocolate", categoria: "Sobremesas", preco: 17.9, emoji: "🍫", descricao: "Milkshake fictício de 400 ml com calda de chocolate e chantilly." },
  { id: "brownie", nome: "Brownie com Sorvete", categoria: "Sobremesas", preco: 15.9, emoji: "🍦", descricao: "Brownie fictício quentinho servido com uma bola de sorvete de creme." },
];

const CATEGORIAS = ["Todos", ...new Set(ITENS.map((item) => item.categoria))];

const estado = {
  categoria: "Todos",
  busca: "",
  carrinho: new Map(), // id -> quantidade
};

const elementos = {
  categorias: document.getElementById("categorias"),
  busca: document.getElementById("busca"),
  grade: document.getElementById("grade-itens"),
  semResultados: document.getElementById("sem-resultados"),
  resultadoBusca: document.getElementById("resultado-busca"),
  contador: document.getElementById("contador-carrinho"),
  anuncio: document.getElementById("anuncio"),
  carrinho: document.getElementById("carrinho"),
  fundoCarrinho: document.getElementById("fundo-carrinho"),
  abrirCarrinho: document.getElementById("abrir-carrinho"),
  fecharCarrinho: document.getElementById("fechar-carrinho"),
  listaCarrinho: document.getElementById("lista-carrinho"),
  carrinhoVazio: document.getElementById("carrinho-vazio"),
  total: document.getElementById("total-carrinho"),
  form: document.getElementById("form-pedido"),
  enviar: document.getElementById("enviar-whatsapp"),
  nome: document.getElementById("nome"),
  entrega: document.getElementById("entrega"),
  observacoes: document.getElementById("observacoes"),
};

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function itensFiltrados() {
  const termo = normalizar(estado.busca);
  return ITENS.filter((item) => {
    const naCategoria = estado.categoria === "Todos" || item.categoria === estado.categoria;
    const noTermo =
      !termo ||
      normalizar(`${item.nome} ${item.descricao} ${item.categoria}`).includes(termo);
    return naCategoria && noTermo;
  });
}

function renderizarCategorias() {
  elementos.categorias.replaceChildren(
    ...CATEGORIAS.map((categoria) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "categoria";
      botao.textContent = categoria;
      botao.setAttribute("aria-pressed", String(categoria === estado.categoria));
      botao.addEventListener("click", () => {
        estado.categoria = categoria;
        renderizarCategorias();
        renderizarItens();
      });
      return botao;
    }),
  );
}

function renderizarItens() {
  const itens = itensFiltrados();

  elementos.grade.replaceChildren(
    ...itens.map((item) => {
      const artigo = document.createElement("article");
      artigo.className = "item";

      const topo = document.createElement("div");
      topo.className = "item__topo";

      const emoji = document.createElement("span");
      emoji.className = "item__emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = item.emoji;

      const categoria = document.createElement("p");
      categoria.className = "item__categoria";
      categoria.textContent = item.categoria;

      topo.append(emoji, categoria);

      const titulo = document.createElement("h3");
      titulo.textContent = item.nome;

      const descricao = document.createElement("p");
      descricao.className = "item__descricao";
      descricao.textContent = item.descricao;

      const rodape = document.createElement("div");
      rodape.className = "item__rodape";

      const preco = document.createElement("span");
      preco.className = "item__preco";
      preco.textContent = formatarPreco(item.preco);

      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "botao-adicionar";
      botao.textContent = "Adicionar";
      botao.setAttribute("aria-label", `Adicionar ${item.nome} ao carrinho`);
      botao.addEventListener("click", () => alterarQuantidade(item.id, 1));

      rodape.append(preco, botao);
      artigo.append(topo, titulo, descricao, rodape);
      return artigo;
    }),
  );

  elementos.semResultados.hidden = itens.length !== 0;
  elementos.resultadoBusca.textContent =
    itens.length === 1 ? "1 item encontrado." : `${itens.length} itens encontrados.`;
}

function totalCarrinho() {
  let total = 0;
  for (const [id, quantidade] of estado.carrinho) {
    const item = ITENS.find((candidato) => candidato.id === id);
    if (item) total += item.preco * quantidade;
  }
  return total;
}

function quantidadeTotal() {
  let total = 0;
  for (const quantidade of estado.carrinho.values()) total += quantidade;
  return total;
}

function alterarQuantidade(id, delta) {
  const atual = estado.carrinho.get(id) || 0;
  const nova = atual + delta;
  const item = ITENS.find((candidato) => candidato.id === id);

  if (nova <= 0) {
    estado.carrinho.delete(id);
    if (item) elementos.anuncio.textContent = `${item.nome} removido do carrinho.`;
  } else {
    estado.carrinho.set(id, nova);
    if (item && delta > 0) {
      elementos.anuncio.textContent = `${item.nome} adicionado. Quantidade: ${nova}.`;
    }
  }
  renderizarCarrinho();
}

function removerItem(id) {
  const item = ITENS.find((candidato) => candidato.id === id);
  estado.carrinho.delete(id);
  if (item) elementos.anuncio.textContent = `${item.nome} removido do carrinho.`;
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const quantidade = quantidadeTotal();
  elementos.contador.textContent = String(quantidade);
  elementos.contador.setAttribute(
    "aria-label",
    quantidade === 1 ? "1 item no carrinho" : `${quantidade} itens no carrinho`,
  );

  elementos.carrinhoVazio.hidden = estado.carrinho.size !== 0;
  elementos.enviar.disabled = estado.carrinho.size === 0;
  elementos.total.textContent = formatarPreco(totalCarrinho());

  elementos.listaCarrinho.replaceChildren(
    ...[...estado.carrinho.entries()].map(([id, qtd]) => {
      const item = ITENS.find((candidato) => candidato.id === id);
      const li = document.createElement("li");
      li.className = "carrinho__item";
      if (!item) return li;

      const topo = document.createElement("div");
      topo.className = "carrinho__item-topo";

      const nome = document.createElement("span");
      nome.className = "carrinho__item-nome";
      nome.textContent = item.nome;

      const precoUnitario = document.createElement("span");
      precoUnitario.className = "carrinho__item-preco";
      precoUnitario.textContent = `${formatarPreco(item.preco)} un.`;

      topo.append(nome, precoUnitario);

      const acoes = document.createElement("div");
      acoes.className = "carrinho__item-acoes";

      const controle = document.createElement("div");
      controle.className = "quantidade";

      const diminuir = document.createElement("button");
      diminuir.type = "button";
      diminuir.textContent = "−";
      diminuir.setAttribute("aria-label", `Diminuir quantidade de ${item.nome}`);
      diminuir.addEventListener("click", () => alterarQuantidade(id, -1));

      const saida = document.createElement("output");
      saida.textContent = String(qtd);
      saida.setAttribute("aria-label", `Quantidade de ${item.nome}: ${qtd}`);

      const aumentar = document.createElement("button");
      aumentar.type = "button";
      aumentar.textContent = "+";
      aumentar.setAttribute("aria-label", `Aumentar quantidade de ${item.nome}`);
      aumentar.addEventListener("click", () => alterarQuantidade(id, 1));

      controle.append(diminuir, saida, aumentar);

      const subtotal = document.createElement("span");
      subtotal.className = "carrinho__subtotal";
      subtotal.textContent = formatarPreco(item.preco * qtd);

      const remover = document.createElement("button");
      remover.type = "button";
      remover.className = "botao-remover";
      remover.textContent = "Remover";
      remover.setAttribute("aria-label", `Remover ${item.nome} do carrinho`);
      remover.addEventListener("click", () => removerItem(id));

      acoes.append(controle, subtotal, remover);
      li.append(topo, acoes);
      return li;
    }),
  );
}

let elementoAntesDoCarrinho = null;

function abrirCarrinho() {
  elementoAntesDoCarrinho = document.activeElement;
  elementos.carrinho.hidden = false;
  elementos.fundoCarrinho.hidden = false;
  document.body.style.overflow = "hidden";
  elementos.fecharCarrinho.focus();
}

function fecharCarrinho() {
  elementos.carrinho.hidden = true;
  elementos.fundoCarrinho.hidden = true;
  document.body.style.overflow = "";
  if (elementoAntesDoCarrinho) elementoAntesDoCarrinho.focus();
}

function montarMensagemWhatsApp() {
  const linhas = ["Olá! Quero fazer um pedido (demonstração):", ""];

  for (const [id, qtd] of estado.carrinho) {
    const item = ITENS.find((candidato) => candidato.id === id);
    if (item) {
      linhas.push(`• ${qtd}x ${item.nome} — ${formatarPreco(item.preco * qtd)}`);
    }
  }

  linhas.push("", `Total: ${formatarPreco(totalCarrinho())}`);
  linhas.push(`Forma: ${elementos.entrega.value}`);

  const nome = elementos.nome.value.trim();
  if (nome) linhas.push(`Nome: ${nome}`);

  const observacoes = elementos.observacoes.value.trim();
  if (observacoes) linhas.push(`Observações: ${observacoes}`);

  return linhas.join("\n");
}

elementos.busca.addEventListener("input", (evento) => {
  estado.busca = evento.target.value;
  renderizarItens();
});

elementos.abrirCarrinho.addEventListener("click", abrirCarrinho);
elementos.fecharCarrinho.addEventListener("click", fecharCarrinho);
elementos.fundoCarrinho.addEventListener("click", fecharCarrinho);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !elementos.carrinho.hidden) fecharCarrinho();
});

elementos.form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (estado.carrinho.size === 0) return;
  const texto = encodeURIComponent(montarMensagemWhatsApp());
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`, "_blank", "noopener");
});

renderizarCategorias();
renderizarItens();
renderizarCarrinho();
