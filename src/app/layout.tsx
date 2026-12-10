import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Serifa macia (eixo SOFT) para frases; grotesca neutra para UI e preços. Escolhidas no prototype "Couro".
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"], variable: "--font-serif-face" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans-face" });

export const metadata: Metadata = {
  title: "NOHA — concept",
  description: "Exclusividade a cada passo. Conceito não oficial.",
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
