import Link from "next/link";
import { obterMensagens } from "@/idiomas";
import { modulosComerciais } from "@/config/modulos-comerciais";

export default function NavegacaoModulos() {
  const mensagens = obterMensagens();

  return (
    <nav aria-label={mensagens.comercial.nomeNavegacao}>
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
        {modulosComerciais.map(({ codigo, destino }) => {
          const rotulo = mensagens.comercial.modulos[codigo];

          return (
            <li key={codigo} className="text-sm font-medium">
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
