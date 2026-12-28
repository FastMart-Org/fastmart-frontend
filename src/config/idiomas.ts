export const configuracaoIdiomas = {
  inicial: "pt",
  disponiveis: ["pt", "en"],
} as const;

export type CodigoIdioma =
  (typeof configuracaoIdiomas.disponiveis)[number];
