# Sabor & Brasa — Cardápio Digital (Demonstração)

> **Projeto demonstrativo e fictício, criado para portfólio.**
> A lanchonete "Sabor & Brasa", todos os itens, descrições, preços e o
> telefone de WhatsApp são inventados. Nenhum dado real, contato real ou
> chave de acesso é usado, e nenhum pedido de verdade é enviado.

Cardápio digital de uma lanchonete fictícia, feito do zero com HTML, CSS e
JavaScript puros — sem frameworks, sem bibliotecas, sem fontes ou imagens de
terceiros. Os ícones são SVG inline e os emojis são do próprio sistema.

## Funcionalidades

- **Aviso demonstrativo visível** no topo da página, deixando claro que se
  trata de um exemplo fictício.
- **Categorias** com filtro por toque/clique: Lanches, Acompanhamentos,
  Bebidas e Sobremesas (mais a opção "Todos"), geradas a partir dos dados.
- **Busca** por nome, descrição ou categoria, ignorando acentos e
  maiúsculas (buscar "suco" ou "SUCO" funciona do mesmo jeito), com
  contagem de resultados anunciada para leitores de tela.
- **12 itens fictícios** com nome, descrição e preço formatado em real
  (ex.: `R$ 24,90`).
- **Carrinho lateral** (drawer) com:
  - adicionar itens pelo cardápio;
  - aumentar e diminuir quantidades (ao chegar a zero, o item sai);
  - remover um item de uma vez;
  - subtotal por item e **cálculo automático do total**;
  - contador de itens no botão do cabeçalho.
- **Montagem do pedido para WhatsApp**: nome opcional, retirada ou entrega
  e observações entram numa mensagem formatada com itens, quantidades,
  subtotais e total, aberta via link `wa.me` com o texto já preenchido.
  O número usado é o placeholder fictício **`5500000000000`** e o botão
  fica desabilitado enquanto o carrinho está vazio.
- **Responsivo**: grade de itens que se adapta do celular ao desktop e
  carrinho em tela cheia em aparelhos estreitos.
- **Acessível**: HTML semântico, link "pular para o cardápio", rótulos em
  todos os campos, foco visível, `aria-pressed` nos filtros, regiões
  `aria-live` para resultados/total, fechamento do carrinho com `Esc` ou
  clique fora, retorno do foco ao botão que abriu o carrinho e respeito a
  `prefers-reduced-motion`.

## Tecnologias

- **HTML5** semântico (`header`, `main`, `section`, `article`, `aside`,
  `footer`), com SVG inline para os ícones.
- **CSS3** puro: variáveis, Flexbox, Grid, media queries e estados de foco.
  Nenhuma fonte externa — usa a pilha de fontes do sistema.
- **JavaScript** puro (sem dependências): dados do cardápio em um array,
  renderização com `createElement`/`textContent` (sem injetar HTML a partir
  de texto digitado), `Map` para o carrinho, `Intl` via
  `toLocaleString("pt-BR", { style: "currency", currency: "BRL" })` para
  preços e `encodeURIComponent` para montar a mensagem do WhatsApp.

## Como rodar

Não há build nem instalação. Qualquer uma das opções funciona:

1. **Abrir direto no navegador**: dê dois cliques em `index.html` (ou abra
   o arquivo pelo navegador). Tudo funciona localmente.
2. **Servidor local simples** (recomendado para testar como em produção),
   a partir da pasta do projeto:

   ```bash
   python3 -m http.server 8000
   ```

   Depois acesse `http://localhost:8000` no navegador.

   Alternativa com Node, se preferir:

   ```bash
   npx serve .
   ```

Para apenas conferir a sintaxe do JavaScript:

```bash
node --check script.js
```

## Estrutura

```text
exemplo-lanchonete-cardapio/
├── index.html   # Estrutura da página: aviso demo, cabeçalho, busca,
│                # filtros, grade do cardápio e carrinho lateral
├── style.css    # Todo o visual: layout responsivo, componentes,
│                # estados de foco e acessibilidade
├── script.js    # Dados fictícios, busca/filtros, carrinho, total e
│                # montagem da mensagem de WhatsApp
└── README.md    # Este arquivo
```

## O que um cliente real trocaria

Para transformar esta demonstração no cardápio de uma lanchonete de
verdade, seria preciso substituir — no mínimo — o seguinte:

1. **Número de WhatsApp**: trocar o placeholder `5500000000000` pela
   constante `WHATSAPP_NUMERO` no topo de `script.js`, usando o número
   real no formato DDI + DDD + número, só dígitos
   (ex.: `5511999999999` — também fictício, apenas como formato).
2. **Identidade**: nome da lanchonete, slogan, cores (variáveis no topo de
   `style.css`), logotipo e fotos reais dos produtos (com direitos de uso
   próprios), no lugar do SVG e dos emojis.
3. **Cardápio real**: itens, descrições, categorias e preços atualizados
   no array `ITENS` de `script.js`, incluindo adicionais, combos, tamanhos
   e itens indisponíveis, se existirem.
4. **Regras do pedido**: taxa e área de entrega, pedido mínimo, horários
   de funcionamento, formas de pagamento e tempo estimado — hoje a
   demonstração só pergunta retirada/entrega e observações, sem cobrar
   nada nem validar endereço.
5. **Aviso demonstrativo**: remover a faixa "Projeto demonstrativo" e as
   notas sobre dados fictícios.
6. **Publicação**: hospedar os arquivos (qualquer hospedagem estática
   serve), apontar o domínio do cliente, ativar HTTPS e, se quiser,
   adicionar favicon, metadados de compartilhamento (Open Graph) e
   analytics com consentimento.
7. **Evoluções possíveis**: painel para o lojista editar itens sem mexer
   em código, pagamento online, cupons, status do pedido e integração com
   sistema de delivery — nada disso existe nesta demonstração, que é
   propositalmente só front-end estático.

## Limitações desta demonstração

- Sem back-end, banco de dados ou login: o carrinho vive só na memória da
  página e some ao recarregar.
- O "envio" apenas abre o WhatsApp com a mensagem pronta; a confirmação,
  o pagamento e a entrega aconteceriam na conversa, fora do site.
- Preços e itens são ilustrativos e não representam nenhum negócio real.
