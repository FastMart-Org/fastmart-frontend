import { ShoppingCart } from "lucide-react";
import { obterMensagens } from "@/idiomas";

export default function AcessoCarrinho() {
  const mensagens = obterMensagens();

  return (
    <div
      role="group"
      aria-label={mensagens.cabecalho.nomeAcessoCarrinho}
      aria-disabled="true"
      className="flex shrink-0 cursor-default items-center gap-2 text-sm font-medium text-texto-principal"
    >
      <ShoppingCart
        aria-hidden="true"
        size={18}
        className="text-texto-secundario"
      />
      <span className="sr-only sm:not-sr-only">
        {mensagens.cabecalho.carrinho}
      </span>
    </div>
  );
}
