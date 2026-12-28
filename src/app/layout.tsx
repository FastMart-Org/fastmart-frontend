import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { configuracaoIdiomas } from "@/config/idiomas";
import CabecalhoGlobal from "@/components/layout/CabecalhoGlobal";
import { obterMensagens } from "@/idiomas";
import "./globals.css";

const fonteInter = Inter({
  variable: "--fonte-inter",
  subsets: ["latin"],
  display: "swap",
});

const mensagens = obterMensagens();

export const metadata: Metadata = {
  title: mensagens.aplicacao.nome,
  description: mensagens.aplicacao.descricao,
};

export default function LayoutRaiz({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={configuracaoIdiomas.inicial}
      className={`${fonteInter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <CabecalhoGlobal />
        {children}
      </body>
    </html>
  );
}
