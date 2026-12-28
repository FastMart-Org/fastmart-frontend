import FastMartLogo from "@/components/shared/FastMartLogo";
import NavegacaoModulos from "@/components/layout/NavegacaoModulos";
import BarraPesquisa from "@/components/layout/BarraPesquisa";
import AcessoConta from "@/components/layout/AcessoConta";
import AcessoCarrinho from "@/components/layout/AcessoCarrinho";
import AcessoNotificacoes from "@/components/layout/AcessoNotificacoes";
import MenuNavegacaoMovel from "@/components/layout/MenuNavegacaoMovel";

export default function CabecalhoGlobal() {
  return (
    <header className="w-full shrink-0 border-b border-borda bg-fundo-principal">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:min-h-16 sm:flex-nowrap sm:px-6 sm:py-0 lg:px-8">
        <FastMartLogo />
        <div className="order-last w-full min-w-0 sm:order-none sm:max-w-xl sm:flex-1">
          <BarraPesquisa />
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5">
          <AcessoConta />
          <AcessoCarrinho />
          <AcessoNotificacoes />
        </div>
        <MenuNavegacaoMovel>
          <NavegacaoModulos modo="movel" />
        </MenuNavegacaoMovel>
      </div>
      <div className="hidden sm:block">
        <NavegacaoModulos />
      </div>
    </header>
  );
}
