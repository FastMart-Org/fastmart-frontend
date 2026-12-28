import { Search } from "lucide-react";
import { obterMensagens } from "@/idiomas";

export default function BarraPesquisa() {
  const mensagens = obterMensagens();

  return (
    <div
      role="search"
      aria-label={mensagens.pesquisa.nomeRegiao}
      className="w-full"
    >
      <label htmlFor="pesquisa-fastmart" className="sr-only">
        {mensagens.pesquisa.rotuloCampo}
      </label>
      <div className="flex h-11 items-center gap-2 rounded-full border border-borda bg-fundo-secundario px-3 transition-colors focus-within:border-primaria focus-within:ring-2 focus-within:ring-primaria-suave">
        <Search
          aria-hidden="true"
          size={18}
          className="shrink-0 text-texto-secundario"
        />
        <input
          id="pesquisa-fastmart"
          type="search"
          name="consulta"
          placeholder={mensagens.pesquisa.placeholder}
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-texto-principal outline-none placeholder:text-texto-secundario"
        />
        <button
          type="button"
          aria-label={mensagens.comum.pesquisar}
          disabled
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-primaria px-2.5 text-white transition-colors hover:bg-primaria-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaria disabled:cursor-not-allowed disabled:opacity-75 sm:px-3"
        >
          <Search aria-hidden="true" size={16} />
          <span className="sr-only sm:not-sr-only sm:ml-2">
            {mensagens.comum.pesquisar}
          </span>
        </button>
      </div>
    </div>
  );
}
