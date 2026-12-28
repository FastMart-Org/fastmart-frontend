"use client";

import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { obterMensagens } from "@/idiomas";

type PropriedadesMenuNavegacao = {
  children: ReactNode;
};

export default function MenuNavegacaoMovel({
  children,
}: PropriedadesMenuNavegacao) {
  const caminhoActual = usePathname();

  return (
    <EstadoMenuNavegacao key={caminhoActual}>
      {children}
    </EstadoMenuNavegacao>
  );
}

function EstadoMenuNavegacao({ children }: PropriedadesMenuNavegacao) {
  const [menuAberto, definirMenuAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const mensagens = obterMensagens();

  useEffect(() => {
    const breakpointDesktop = window.matchMedia("(min-width: 40rem)");
    const fecharNoDesktop = (evento: MediaQueryListEvent) => {
      if (evento.matches) {
        definirMenuAberto(false);
      }
    };

    breakpointDesktop.addEventListener("change", fecharNoDesktop);
    return () =>
      breakpointDesktop.removeEventListener("change", fecharNoDesktop);
  }, []);

  useEffect(() => {
    if (!menuAberto) {
      return;
    }

    const fecharComEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        definirMenuAberto(false);
        botaoMenu.current?.focus();
      }
    };

    window.addEventListener("keydown", fecharComEscape);
    return () => window.removeEventListener("keydown", fecharComEscape);
  }, [menuAberto]);

  return (
    <>
      <button
        ref={botaoMenu}
        type="button"
        aria-label={
          menuAberto
            ? mensagens.cabecalho.fecharMenuNavegacao
            : mensagens.cabecalho.abrirMenuNavegacao
        }
        aria-expanded={menuAberto}
        aria-controls="menu-navegacao-movel"
        onClick={() => definirMenuAberto((aberto) => !aberto)}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-borda bg-fundo-principal text-texto-principal transition-colors hover:bg-fundo-secundario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaria sm:hidden"
      >
        {menuAberto ? (
          <X aria-hidden="true" size={20} />
        ) : (
          <Menu aria-hidden="true" size={20} />
        )}
      </button>
      <div
        id="menu-navegacao-movel"
        hidden={!menuAberto}
        className="order-last basis-full rounded-lg border border-borda bg-fundo-principal sm:hidden"
      >
        {children}
      </div>
    </>
  );
}
