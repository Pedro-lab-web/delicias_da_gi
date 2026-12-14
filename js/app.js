/* =========================================================
   Delícias da Gi — lógica da página (vanilla JS)
   Lê os dados de js/dados.js (window.DADOS), monta a
   vitrine, o cardápio e o pedido enviado ao WhatsApp.
   ========================================================= */
(function () {
  "use strict";

  var D = window.DADOS;
  if (!D) {
    console.error("js/dados.js não foi carregado antes de js/app.js.");
    return;
  }

  var CHAVE_STORAGE = "deliciasdagi:pedido";
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Utilidades ---------- */

  // É texto ainda não definido? (contém [ ... ])
  function pendente(txt) { return /\[[^\]]*\]/.test(String(txt || "")); }

  // Cria nós de texto destacando os trechos [ ... ] (sem usar innerHTML).
  function textoMarcado(txt) {
    var frag = document.createDocumentFragment();
    String(txt == null ? "" : txt).split(/(\[[^\]]*\])/).forEach(function (parte) {
      if (!parte) return;
      if (/^\[[^\]]*\]$/.test(parte)) {
        var s = document.createElement("span");
        s.className = "pendente";
        s.textContent = parte;
        frag.appendChild(s);
      } else {
        frag.appendChild(document.createTextNode(parte));
      }
    });
    return frag;
  }

  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") n.className = attrs[k];
        else if (k === "text") n.appendChild(textoMarcado(attrs[k]));
        else n.setAttribute(k, attrs[k]);
      });
    }
    (filhos || []).forEach(function (f) { if (f) n.appendChild(f); });
    return n;
  }

  function anunciar(msg) {
    var a = $("#anuncio");
    a.textContent = "";
    // pequeno atraso para leitores de tela perceberem a mudança
    setTimeout(function () { a.textContent = msg; }, 50);
  }

  function numeroWhatsValido() {
    return /^\d{12,13}$/.test(String(D.casa.whatsapp || ""));
  }

  // Esconde a imagem se a URL falhar, mantendo o fundo do card
  function imagemSegura(img) {
    img.addEventListener("error", function () {
      img.style.visibility = "hidden";
      img.removeAttribute("alt");
      img.setAttribute("aria-hidden", "true");
    });
  }

  /* ---------- Informações da casa ---------- */

  function preencherCasa() {
    $$("[data-casa]").forEach(function (n) {
      var v = D.casa[n.getAttribute("data-casa")];
      if (v == null || v === "") return;
      n.textContent = "";
      n.appendChild(textoMarcado(v));
    });

    var capa = $("#capa-img");
    if (D.casa.fotoCapa && D.casa.fotoCapa.url) {
      imagemSegura(capa);
      capa.src = D.casa.fotoCapa.url;
      capa.alt = D.casa.fotoCapa.alt || "";
    } else {
      capa.closest("figure").hidden = true;
    }

    // WhatsApp no contato
    var lw = $("#link-whats");
    if (numeroWhatsValido()) {
      lw.href = "https://wa.me/" + D.casa.whatsapp;
      lw.target = "_blank";
      lw.rel = "noopener";
    }

    // Instagram
    var li = $("#link-insta");
    if (D.casa.instagramUrl) {
      li.href = D.casa.instagramUrl;
      li.target = "_blank";
      li.rel = "noopener";
    } else {
      var span = el("span");
      span.appendChild(textoMarcado(D.casa.instagram));
      li.replaceWith(span);
    }

    // Mapa com o endereço completo (sem colchetes)
    var endereco = [D.casa.endereco, D.casa.cidade]
      .join(", ")
      .replace(/\[[^\]]*\]/g, " ")
      .replace(/[—,]+/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
    $("#link-mapa").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(endereco);

    // Horários
    var dl = $("#horarios");
    (D.casa.horarios || []).forEach(function (h) {
      dl.appendChild(el("div", null, [el("dt", { text: h.dias }), el("dd", { text: h.horas })]));
    });
  }

  function montarAvisos() {
    var box = $("#avisos");
    var lista = (D.avisos || []).filter(Boolean);
    if (!lista.length) return;
    lista.forEach(function (a) { box.appendChild(el("p", { text: a })); });
    box.hidden = false;
  }

  /* ---------- Catálogo (índice de todos os itens) ---------- */

  var catalogo = {};
  function indexar() {
    (D.semana.itens || []).forEach(function (i) { catalogo[i.id] = i; });
    (D.cardapio || []).forEach(function (c) {
      (c.itens || []).forEach(function (i) { catalogo[i.id] = i; });
    });
  }

  function botaoAdicionar(item, classe) {
    var b = el("button", {
      type: "button",
      class: "botao botao--pequeno " + (classe || "botao--principal"),
      "data-add": item.id
    });
    if (item.disponivel === false) {
      b.textContent = "Esgotado";
      b.disabled = true;
    } else {
      b.textContent = "Adicionar";
      var nome = item.nome.replace(/[\[\]]/g, "");
      b.setAttribute("aria-label", "Adicionar " + nome + " ao pedido");
    }
    return b;
  }

  /* ---------- Vitrine ---------- */

  function montarVitrine() {
    var s = D.semana;
    if (s.titulo) $("#fornadas-titulo").textContent = s.titulo;
    if (s.periodo) $("#fornadas-periodo").appendChild(textoMarcado("Semana de " + s.periodo));
    if (s.observacao) $("#fornadas-obs").appendChild(textoMarcado(s.observacao));

    var ul = $("#vitrine");
    (s.itens || []).forEach(function (item) {
      var esgotado = item.disponivel === false;

      var figura = null;
      if (item.foto) {
        var img = el("img", {
          src: item.foto, alt: item.alt || "", loading: "lazy", decoding: "async",
          width: "640", height: "480"
        });
        imagemSegura(img);
        figura = el("figure", { class: "produto__foto" }, [img]);
      }

      var meta = el("div", { class: "produto__meta" }, [
        el("span", { class: "produto__preco", text: item.preco }),
        item.dia ? el("span", { class: "produto__dia", text: item.dia }) : null,
        esgotado ? el("span", { class: "etiqueta etiqueta--esgotado", text: "Esgotado" }) : null
      ]);

      var corpo = el("div", { class: "produto__corpo" }, [
        el("h3", { class: "produto__nome", text: item.nome }),
        item.descricao ? el("p", { class: "produto__desc", text: item.descricao }) : null,
        meta,
        el("div", { class: "produto__acao" }, [botaoAdicionar(item)])
      ]);

      ul.appendChild(el("li", null, [
        el("article", { class: "produto" + (esgotado ? " produto--esgotado" : "") }, [figura, corpo])
      ]));
    });
  }

  /* ---------- Cardápio ---------- */

  function montarCardapio() {
    var box = $("#lista-cardapio");
    var filtros = $("#filtros");
    var cats = D.cardapio || [];

    cats.forEach(function (c, idx) {
      var lista = el("ul", { class: "categoria__lista", role: "list" });
      (c.itens || []).forEach(function (item) {
        var info = el("div", { class: "item__info" }, [
          el("p", { class: "item__nome", text: item.nome }),
          item.descricao ? el("p", { class: "item__desc", text: item.descricao }) : null,
          el("p", { class: "item__preco", text: item.preco }),
          item.encomenda ? el("span", { class: "etiqueta", text: "Sob encomenda" }) : null
        ]);
        lista.appendChild(el("li", { class: "item" }, [
          info,
          el("div", { class: "item__acao" }, [botaoAdicionar(item, "botao--contorno")])
        ]));
      });
      var tituloId = "cat-" + idx;
      box.appendChild(el("section", { class: "categoria", "data-cat": String(idx), "aria-labelledby": tituloId }, [
        el("h3", { class: "categoria__titulo", id: tituloId, text: c.categoria }),
        lista
      ]));
    });

    // Filtros só fazem sentido com 2+ categorias
    if (cats.length < 2) { filtros.hidden = true; return; }

    function criarFiltro(rotulo, valor) {
      var b = el("button", { type: "button", class: "filtro", "data-filtro": valor, "aria-pressed": valor === "todos" ? "true" : "false" });
      b.appendChild(textoMarcado(rotulo));
      return b;
    }
    filtros.appendChild(criarFiltro("Todos", "todos"));
    cats.forEach(function (c, idx) { filtros.appendChild(criarFiltro(c.categoria, String(idx))); });

    filtros.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filtro]");
      if (!b) return;
      var v = b.getAttribute("data-filtro");
      $$(".filtro", filtros).forEach(function (f) { f.setAttribute("aria-pressed", String(f === b)); });
      $$(".categoria", box).forEach(function (sec) {
        sec.hidden = v !== "todos" && sec.getAttribute("data-cat") !== v;
      });
    });
  }

  /* ---------- Pedido (carrinho) ---------- */

  var pedido = {}; // { id: quantidade }

  function carregarPedido() {
    try {
      var salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE) || "{}");
      Object.keys(salvo).forEach(function (id) {
        var it = catalogo[id];
        var q = parseInt(salvo[id], 10);
        if (it && it.disponivel !== false && q > 0) pedido[id] = Math.min(q, 99);
      });
    } catch (e) { /* armazenamento indisponível: segue sem salvar */ }
  }

  function salvarPedido() {
    try { localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pedido)); } catch (e) { /* ignora */ }
  }

  function totalItens() {
    return Object.keys(pedido).reduce(function (s, id) { return s + pedido[id]; }, 0);
  }

  function alterar(id, delta) {
    var atual = pedido[id] || 0;
    var novo = Math.max(0, Math.min(99, atual + delta));
    if (novo === 0) delete pedido[id]; else pedido[id] = novo;
    salvarPedido();
    renderCarrinho();
    return novo;
  }

  function renderCarrinho() {
    var ul = $("#carrinho");
    ul.textContent = "";
    var ids = Object.keys(pedido);
    $("#pedido-vazio").hidden = ids.length > 0;

    ids.forEach(function (id) {
      var it = catalogo[id];
      var nomeLimpo = it.nome.replace(/[\[\]]/g, "");
      var nome = el("span", { class: "carrinho__nome", text: it.nome });
      nome.appendChild(el("span", { class: "carrinho__preco", text: it.preco }));

      var menos = el("button", { type: "button", class: "qtd__botao", "data-menos": id, "aria-label": "Diminuir " + nomeLimpo });
      menos.textContent = "−";
      var mais = el("button", { type: "button", class: "qtd__botao", "data-mais": id, "aria-label": "Aumentar " + nomeLimpo });
      mais.textContent = "+";
      var valor = el("span", { class: "qtd__valor", "aria-label": "Quantidade" });
      valor.textContent = String(pedido[id]);

      ul.appendChild(el("li", { class: "carrinho__item" }, [
        nome,
        el("div", { class: "qtd" }, [menos, valor, mais])
      ]));
    });

    var total = totalItens();
    $("#barra-qtd").textContent = String(total);
    $("#barra-qtd").setAttribute("aria-label", total + (total === 1 ? " item" : " itens"));
    atualizarBarra();
  }

  /* Barra fixa: aparece quando há itens e a seção do pedido não está visível */
  var pedidoVisivel = false;
  function atualizarBarra() {
    $("#barra-pedido").hidden = totalItens() === 0 || pedidoVisivel;
  }
  function observarPedido() {
    if (!("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entradas) {
      pedidoVisivel = entradas[0].isIntersecting;
      atualizarBarra();
    }, { threshold: 0.15 }).observe($("#pedido"));
  }

  function ligarEventosCarrinho() {
    document.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add]");
      if (add && !add.disabled) {
        var id = add.getAttribute("data-add");
        var q = alterar(id, 1);
        anunciar(catalogo[id].nome.replace(/[\[\]]/g, "") + " adicionado. Quantidade: " + q + ".");
        add.textContent = "Adicionado ✓";
        clearTimeout(add._t);
        add._t = setTimeout(function () { add.textContent = "Adicionar"; }, 1200);
        return;
      }
      var menos = e.target.closest("[data-menos]");
      var mais = e.target.closest("[data-mais]");
      if (menos || mais) {
        var idq = (menos || mais).getAttribute(menos ? "data-menos" : "data-mais");
        var nova = alterar(idq, menos ? -1 : 1);
        var nomeq = catalogo[idq].nome.replace(/[\[\]]/g, "");
        anunciar(nova ? nomeq + ": " + nova + "." : nomeq + " removido do pedido.");
        // mantém o foco em um controle que ainda exista
        var alvo = $('[data-' + (menos ? "menos" : "mais") + '="' + idq + '"]') || $("#form-pedido legend");
        if (alvo && alvo.focus) alvo.focus();
      }
    });

    $("#limpar-pedido").addEventListener("click", function () {
      pedido = {};
      salvarPedido();
      renderCarrinho();
      anunciar("Pedido limpo.");
    });
  }

  /* ---------- Formulário ---------- */

  function montarFormulario() {
    var box = $("#opcoes-recebimento");
    (D.casa.formasRecebimento || []).forEach(function (f, i) {
      var input = el("input", { type: "radio", name: "recebimento", value: f });
      if (i === 0) input.checked = true;
      var lbl = el("label", { class: "opcao" }, [input]);
      lbl.appendChild(textoMarcado(f));
      box.appendChild(lbl);
    });

    box.addEventListener("change", function () {
      var v = (($("input[name=recebimento]:checked") || {}).value || "").toLowerCase();
      $("#campo-endereco").hidden = v.indexOf("entrega") === -1;
    });

    $("#tipo").addEventListener("change", function (e) {
      $("#dica-encomenda").hidden = e.target.value !== "Encomenda";
    });

    // Não permite datas passadas
    var hoje = new Date();
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    $("#data").min = hoje.toISOString().slice(0, 10);

    $("#nome").addEventListener("input", function (e) {
      if (e.target.value.trim()) {
        e.target.removeAttribute("aria-invalid");
        $("#erro-nome").hidden = true;
      }
    });

    $("#form-pedido").addEventListener("submit", enviar);
  }

  function dataBR(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }

  function montarMensagem() {
    var tipo = $("#tipo").value;
    var linhas = ["Olá, " + D.casa.nome + "! Gostaria de fazer um(a) *" + tipo + "*:", ""];

    Object.keys(pedido).forEach(function (id) {
      var it = catalogo[id];
      var preco = pendente(it.preco) ? "" : " (" + it.preco + ")";
      linhas.push("• " + pedido[id] + "x " + it.nome + preco);
    });

    linhas.push("");
    linhas.push("*Nome:* " + $("#nome").value.trim());
    var data = dataBR($("#data").value);
    if (data) linhas.push("*Data desejada:* " + data);
    var rec = $("input[name=recebimento]:checked");
    if (rec) linhas.push("*Recebimento:* " + rec.value);
    if (!$("#campo-endereco").hidden && $("#endereco").value.trim()) {
      linhas.push("*Endereço:* " + $("#endereco").value.trim());
    }
    var obs = $("#obs").value.trim();
    if (obs) linhas.push("*Observações:* " + obs);
    linhas.push("");
    linhas.push("Pedido enviado pelo site.");
    return linhas.join("\n");
  }

  function mostrarErro(msg) {
    var e = $("#erro-pedido");
    e.textContent = msg;
    e.hidden = false;
  }

  function enviar(ev) {
    ev.preventDefault();
    $("#erro-pedido").hidden = true;

    if (totalItens() === 0) {
      mostrarErro("Adicione pelo menos um item ao pedido.");
      $("#pedido-vazio a").focus();
      return;
    }
    var nome = $("#nome");
    if (!nome.value.trim()) {
      nome.setAttribute("aria-invalid", "true");
      $("#erro-nome").hidden = false;
      nome.focus();
      return;
    }

    var msg = montarMensagem();

    if (!numeroWhatsValido()) {
      // Protótipo: número ainda não definido em js/dados.js
      console.info("Mensagem que seria enviada ao WhatsApp:\n\n" + msg);
      mostrarErro("O número de WhatsApp da loja ainda não foi configurado [js/dados.js → casa.whatsapp]. A mensagem foi gerada no console do navegador para teste.");
      return;
    }

    window.location.href = "https://wa.me/" + D.casa.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- Início ---------- */

  indexar();
  preencherCasa();
  montarAvisos();
  montarVitrine();
  montarCardapio();
  montarFormulario();
  carregarPedido();
  ligarEventosCarrinho();
  renderCarrinho();
  observarPedido();
})();
