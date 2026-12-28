type CodigoModuloComercial =
  | "produtosFisicos"
  | "produtosDigitais"
  | "saas"
  | "servicosProfissionais"
  | "lojasExternas"
  | "arrendamentos";

type DefinicaoModuloComercial = {
  codigo: CodigoModuloComercial;
  destino: string | null;
};

export const modulosComerciais: readonly DefinicaoModuloComercial[] = [
  { codigo: "produtosFisicos", destino: null },
  { codigo: "produtosDigitais", destino: null },
  { codigo: "saas", destino: null },
  { codigo: "servicosProfissionais", destino: null },
  { codigo: "lojasExternas", destino: null },
  { codigo: "arrendamentos", destino: null },
] as const;
