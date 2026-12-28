import { configuracaoIdiomas, type CodigoIdioma } from "@/config/idiomas";
import { mensagens as mensagensIngles } from "./en";
import { mensagens as mensagensPortugues, type MensagensTraduzidas } from "./pt";

export const mensagensPorIdioma = {
  pt: mensagensPortugues,
  en: mensagensIngles,
} satisfies Record<CodigoIdioma, MensagensTraduzidas>;

export function obterMensagens(
  codigoIdioma: CodigoIdioma = configuracaoIdiomas.inicial,
): MensagensTraduzidas {
  return mensagensPorIdioma[codigoIdioma];
}
