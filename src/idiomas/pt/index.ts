export const mensagens = {
  comum: {
    comprar: "Comprar",
    pesquisar: "Pesquisar",
    cancelar: "Cancelar",
  },
  pesquisa: {
    nomeRegiao: "Pesquisa no FastMart",
    rotuloCampo: "Pesquisar no FastMart",
    placeholder: "Produtos, serviços, lojas ou soluções...",
  },
  cabecalho: {
    nomeAcessoConta: "Acesso à conta",
    conta: "Conta",
    nomeAcessoCarrinho: "Acesso ao carrinho",
    carrinho: "Carrinho",
  },
  aplicacao: {
    nome: "FastMart",
    descricao: "Plataforma integrada de comércio digital.",
  },
  comercial: {
    nomeNavegacao: "Módulos comerciais",
    modulos: {
      produtosFisicos: "Produtos físicos",
      produtosDigitais: "Produtos digitais",
      saas: "SaaS",
      servicosProfissionais: "Serviços profissionais",
      lojasExternas: "Lojas externas",
      arrendamentos: "Arrendamentos",
    },
  },
} as const;

export type EstruturaMensagens<T> = T extends string
  ? string
  : { [Chave in keyof T]: EstruturaMensagens<T[Chave]> };

export type MensagensTraduzidas = EstruturaMensagens<typeof mensagens>;
