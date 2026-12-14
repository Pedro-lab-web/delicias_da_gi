# Delícias da Gi — landing page

Protótipo da landing page da **Delícias da Gi**, doceria e confeitaria artesanal na Rua Timbiras, Campo Alegre de Goiás - GO.

A página foi pensada para quem chega pelo link da bio do Instagram, no celular e no 4G. Pela página dá para:

- ver a vitrine com as **fornadas da semana**;
- consultar o **cardápio**, com filtro por categoria;
- montar um **pedido ou encomenda** e enviar a mensagem pronta para o **WhatsApp** da loja;
- ver **endereço, horários e contato**.

> Este é um protótipo. Tudo que está entre colchetes `[...]` (preços, nomes de produtos, telefone, horários etc.) ainda não foi definido. No site, esses trechos aparecem destacados em amarelo até serem preenchidos.

---

## Tecnologias

- HTML5 semântico, CSS moderno e JavaScript puro (vanilla JS)
- Nenhum framework, pacote npm ou etapa de build
- Fontes do Google Fonts: **Fraunces** (títulos) e **Nunito Sans** (texto)

## Estrutura de pastas

```
/
├── index.html        → estrutura da página
├── css/
│   └── estilos.css   → estilos (mobile-first)
├── js/
│   ├── dados.js      → TODOS os dados editáveis (carregado primeiro)
│   └── app.js        → lógica: vitrine, cardápio, pedido e WhatsApp
├── imagens/          → fotos próprias da loja (opcional)
└── README.md
```

O `index.html` precisa ficar na **raiz** do repositório. Os caminhos são relativos (`css/...`, `js/...`, `imagens/...`), então a página funciona tanto aberta localmente quanto no GitHub Pages.

---

## Como editar o conteúdo

No dia a dia, só o arquivo **`js/dados.js`** precisa ser alterado. Ele tem quatro blocos:

| Bloco | O que contém |
|---|---|
| `casa` | Nome, endereço, WhatsApp, Instagram, horários, formas de recebimento, antecedência para encomendas e foto da capa |
| `avisos` | Avisos curtos que aparecem numa faixa no topo. Deixe `[]` para esconder a faixa. |
| `semana` | Período, observação e itens da vitrine/fornadas da semana |
| `cardapio` | Categorias e itens do cardápio fixo |

### Campos de cada item

```js
{
  id: "fornada-1",          // único, sem espaços nem acentos
  nome: "[Nome do doce 1]",
  descricao: "[Descrição curta]",
  preco: "[preço]",         // texto livre, ex.: "R$ 12,00"
  dia: "[dia da fornada]",  // só na vitrine
  disponivel: true,         // false = mostra "Esgotado" e bloqueia o botão
  encomenda: true,          // só no cardápio: mostra a etiqueta "Sob encomenda"
  foto: "imagens/brigadeiro.jpg", // só na vitrine; "" = card sem foto
  alt: "Descrição da foto para leitores de tela"
}
```

### Configurar o WhatsApp

Em `casa.whatsapp`, coloque **somente números**: 55 + DDD + número.

```js
whatsapp: "5564999999999",
whatsappExibicao: "(64) 9 9999-9999",
```

Enquanto o número não for configurado, o botão **"Enviar pedido pelo WhatsApp"** mostra um aviso em vez de abrir o WhatsApp. Para testar, a mensagem que seria enviada aparece no console do navegador (F12 → Console).

### Fotos

- No protótipo, as fotos vêm de URLs do Unsplash.
- Para usar fotos da própria loja, coloque os arquivos em `imagens/` e aponte para eles em `dados.js`, por exemplo `foto: "imagens/bolo-de-pote.jpg"`.
- Recomendações: JPG ou WebP, cerca de 1200 px de largura na capa e 640 px nos cards, até ~150 KB cada (por causa do 4G). Nomes sem espaços nem acentos.
- Sempre preencha o `alt` com uma descrição curta da foto.
- Se alguma foto não carregar, o card fica com um fundo neutro e o layout não quebra.

### Regras de conteúdo

- Não inventar preços, avaliações, prêmios ou histórias da casa.
- O que ainda não estiver definido fica entre colchetes `[...]`.
- A página não soma total: valores e disponibilidade são confirmados na conversa do WhatsApp. A mensagem só leva o preço de um item quando ele já está definido (sem colchetes).

---

## Como testar localmente

Não precisa instalar nada.

1. Baixe ou clone o repositório.
2. Abra o `index.html` com dois cliques no navegador.

Se preferir um servidor local (mais próximo do site publicado), rode na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

Para conferir no formato de celular, use as ferramentas do navegador (F12 → ícone de celular) com largura de **390 px**.

### Checklist rápido antes de publicar

- [ ] A página não rola para o lado em 390 px
- [ ] As fotos carregam
- [ ] "Adicionar" coloca o item no pedido e a barra "Ver meu pedido" aparece no celular
- [ ] O botão do WhatsApp abre a conversa com a mensagem preenchida (depois de configurar o número)
- [ ] Os textos entre `[...]` que já foram definidos estão preenchidos

---

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `delicias-da-gi`).
2. Envie os arquivos mantendo a estrutura de pastas, com o `index.html` na raiz. Pela web, use **Add file → Upload files** e arraste as pastas `css/`, `js/` e `imagens/` junto com o `index.html` e o `README.md`.
3. Vá em **Settings → Pages**.
4. Em **Build and deployment**, escolha **Source: Deploy from a branch**, depois a branch **main** e a pasta **/ (root)**. Clique em **Save**.
5. Após um ou dois minutos, o site fica disponível em:
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`
6. Coloque esse link na bio do Instagram.

Para atualizar o site (por exemplo, as fornadas da semana), edite o `js/dados.js` direto no GitHub (ícone de lápis), clique em **Commit changes** e aguarde alguns minutos.

> Dica: o GitHub Pages diferencia maiúsculas de minúsculas. `imagens/Bolo.jpg` e `imagens/bolo.jpg` são arquivos diferentes.

---

## Acessibilidade e desempenho

- Contraste das cores conferido para leitura confortável
- Todas as imagens com texto alternativo (`alt`)
- Foco visível ao navegar pelo teclado (`:focus-visible`) e link "Pular para o conteúdo"
- Animações reduzidas para quem ativa `prefers-reduced-motion`
- Botões e campos com área de toque de pelo menos 44 px
- Imagens da vitrine com carregamento preguiçoso (`loading="lazy"`)
- Sem dependências externas além das fontes

## Pendências do protótipo

- [ ] Número do WhatsApp e Instagram
- [ ] Número e bairro do endereço
- [ ] Horários de funcionamento
- [ ] Produtos, descrições e preços da vitrine e do cardápio
- [ ] Frase de apresentação da casa
- [ ] Antecedência mínima para encomendas e definição sobre entrega
- [ ] Fotos próprias da loja em `imagens/`
