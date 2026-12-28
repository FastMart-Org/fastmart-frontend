export const mensagens = {
  comum: {
    comprar: "Comprar",
    pesquisar: "Pesquisar",
    cancelar: "Cancelar",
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
