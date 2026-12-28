import { Bell } from "lucide-react";
import { obterMensagens } from "@/idiomas";

export default function AcessoNotificacoes() {
  const mensagens = obterMensagens();

  return (
    <div
      role="group"
      aria-label={mensagens.cabecalho.nomeAcessoNotificacoes}
      aria-disabled="true"
      className="flex shrink-0 cursor-default items-center gap-2 text-sm font-medium text-texto-secundario"
    >
      <Bell aria-hidden="true" size={18} />
      <span className="hidden sm:inline" aria-hidden="true">
        {mensagens.cabecalho.notificacoes}
        <span className="ml-1 text-xs font-normal">
          ({mensagens.cabecalho.notificacoesEmBreve})
        </span>
      </span>
    </div>
  );
}
