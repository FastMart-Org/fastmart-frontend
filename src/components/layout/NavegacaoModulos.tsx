import Link from "next/link";
import { obterMensagens } from "@/idiomas";
import { modulosComerciais } from "@/config/modulos-comerciais";

type PropriedadesNavegacao = {
  modo?: "desktop" | "movel";
};

export default function NavegacaoModulos({
  modo = "desktop",
}: PropriedadesNavegacao) {
  const mensagens = obterMensagens();
  const classesLista =
    modo === "movel"
      ? "flex flex-col gap-1 p-2"
      : "mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:gap-x-6 lg:px-8";

  return (
    <nav aria-label={mensagens.comercial.nomeNavegacao}>
      <ul className={classesLista}>
        {modulosComerciais.map(({ codigo, destino }) => {
          const rotulo = mensagens.comercial.modulos[codigo];

          return (
            <li
              key={codigo}
              className={
                modo === "movel"
                  ? "rounded-md px-3 py-2 text-sm font-medium"
                  : "text-sm font-medium"
              }
            >
              {destino ? (
                <Link
                  href={destino}
                  className="text-texto-secundario hover:text-primaria-hover focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaria"
                >
                  {rotulo}
                </Link>
              ) : (
                <span aria-disabled="true" className="text-texto-secundario">
                  {rotulo}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
