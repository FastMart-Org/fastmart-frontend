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
} as const;

export type EstruturaMensagens<T> = T extends string
  ? string
  : { [Chave in keyof T]: EstruturaMensagens<T[Chave]> };

export type MensagensTraduzidas = EstruturaMensagens<typeof mensagens>;
