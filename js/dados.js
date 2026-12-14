/* =========================================================
   Delícias da Gi — DADOS EDITÁVEIS
   ---------------------------------------------------------
   Este é o único arquivo que precisa ser alterado no dia a
   dia: fornadas da semana, cardápio, avisos e informações
   da casa. Tudo que ainda não foi definido está entre
   colchetes [...] e aparece assim no site até ser trocado.

   Dicas:
   - "preco" é só texto exibido (ex.: "R$ 12,00"). Deixe
     "[preço]" enquanto não estiver definido.
   - "disponivel: false" mostra o item como "Esgotado" e
     impede que ele seja adicionado ao pedido.
   - "id" precisa ser único e sem espaços.
   - Para trocar uma foto, troque a URL em "foto". Use
     "foto: ''" para mostrar o card sem imagem.
   ========================================================= */

window.DADOS = {
  casa: {
    nome: "Delícias da Gi",
    descricao: "Doceria e confeitaria artesanal",
    chamada: "[Frase curta de apresentação da casa]",
    endereco: "Rua Timbiras, [número] — [bairro]",
    cidade: "Campo Alegre de Goiás - GO",
    // Somente números, com DDI 55 + DDD. Ex.: "5564999999999"
    whatsapp: "[55DDDNÚMERO]",
    whatsappExibicao: "[(64) 9 0000-0000]",
    instagram: "[@usuario]",
    instagramUrl: "", // ex.: "https://instagram.com/usuario"
    horarios: [
      { dias: "[Dias da semana]", horas: "[00h às 00h]" },
      { dias: "[Dias da semana]", horas: "[00h às 00h]" }
    ],
    // Opções de recebimento oferecidas no formulário de pedido
    formasRecebimento: ["Retirada no local", "[Entrega — a definir]"],
    // Antecedência para encomendas (texto livre)
    antecedenciaEncomenda: "[antecedência mínima]",
    fotoCapa: {
      url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=70",
      alt: "Bolo de chocolate com cobertura brilhante sobre um prato"
    }
  },

  // Avisos curtos no topo da página. Deixe [] para esconder.
  avisos: [
    "[Aviso da semana — ex.: fornada extra no sábado]"
  ],

  // Vitrine / fornadas da semana
  semana: {
    titulo: "Fornadas da semana",
    periodo: "[dd/mm a dd/mm]",
    observacao: "[Observação sobre a vitrine desta semana]",
    itens: [
      {
        id: "fornada-1",
        nome: "[Nome do doce 1]",
        descricao: "[Descrição curta]",
        preco: "[preço]",
        dia: "[dia da fornada]",
        disponivel: true,
        foto: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=640&q=70",
        alt: "Biscoitos caseiros empilhados"
      },
      {
        id: "fornada-2",
        nome: "[Nome do doce 2]",
        descricao: "[Descrição curta]",
        preco: "[preço]",
        dia: "[dia da fornada]",
        disponivel: true,
        foto: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=640&q=70",
        alt: "Fatia de bolo em camadas com recheio cremoso"
      },
      {
        id: "fornada-3",
        nome: "[Nome do doce 3]",
        descricao: "[Descrição curta]",
        preco: "[preço]",
        dia: "[dia da fornada]",
        disponivel: false,
        foto: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=640&q=70",
        alt: "Rosquinhas confeitadas com cobertura colorida"
      }
    ]
  },

  // Cardápio fixo, separado por categorias
  cardapio: [
    {
      categoria: "[Bolos]",
      itens: [
        { id: "bolo-1", nome: "[Nome do bolo]", descricao: "[Descrição / tamanhos]", preco: "[preço]", disponivel: true, encomenda: true },
        { id: "bolo-2", nome: "[Nome do bolo]", descricao: "[Descrição / tamanhos]", preco: "[preço]", disponivel: true, encomenda: true }
      ]
    },
    {
      categoria: "[Doces]",
      itens: [
        { id: "doce-1", nome: "[Nome do doce]", descricao: "[Descrição]", preco: "[preço]", disponivel: true },
        { id: "doce-2", nome: "[Nome do doce]", descricao: "[Descrição]", preco: "[preço]", disponivel: true }
      ]
    },
    {
      categoria: "[Salgados / Cafeteria]",
      itens: [
        { id: "outro-1", nome: "[Nome do item]", descricao: "[Descrição]", preco: "[preço]", disponivel: true }
      ]
    }
  ]
};
