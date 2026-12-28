import FastMartLogo from "@/components/shared/FastMartLogo";
import NavegacaoModulos from "@/components/layout/NavegacaoModulos";

export default function CabecalhoGlobal() {
  return (
    <header className="w-full shrink-0 border-b border-borda bg-fundo-principal">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <FastMartLogo />
      </div>
      <NavegacaoModulos />
    </header>
  );
}
