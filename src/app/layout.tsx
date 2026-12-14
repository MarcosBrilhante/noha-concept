import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Serifa macia (eixo SOFT) para frases; grotesca neutra para UI e preços. Escolhidas no prototype "Couro".
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"], variable: "--font-serif-face" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans-face" });

const title = "Noha concept: calçados masculinos de Recife, desde 2015";
const description = "A história, as novidades e as 20 lojas da Noha em uma landing page conceito. Projeto de portfólio, sem vínculo com a marca.";

// A imagem de prévia vem de opengraph-image.jpg; na Vercel o Next monta a URL absoluta com o domínio do projeto.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: "Noha concept" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="bg-fundo font-sans text-tinta">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
