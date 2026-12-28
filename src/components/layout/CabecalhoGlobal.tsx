import FastMartLogo from "@/components/shared/FastMartLogo";
import NavegacaoModulos from "@/components/layout/NavegacaoModulos";
import BarraPesquisa from "@/components/layout/BarraPesquisa";

export default function CabecalhoGlobal() {
  return (
    <header className="w-full shrink-0 border-b border-borda bg-fundo-principal">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <FastMartLogo />
        <div className="ml-auto w-full min-w-0 max-w-xl">
          <BarraPesquisa />
        </div>
      </div>
      <NavegacaoModulos />
    </header>
  );
}
