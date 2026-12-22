import type { Metadata } from "next";
import { Cherry_Bomb_One, Mulish } from "next/font/google";
import "./globals.css";
import jobsData from "@/data/jobs.json";
import { PinkHubProvider } from "@/context/PinkHubContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const cherryBombOne = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const jobIds = jobsData.map((job) => job.id);

export const metadata: Metadata = {
  title: "PinkHub — Sua hub rosa de oportunidades",
  description:
    "Plataforma de vagas e oportunidades de carreira com foco em mulheres, reunindo vagas de APIs públicas e dicas práticas.",
};

/**
 * Layout raiz: fontes, contexto, cabeçalho e rodapé.
 *
 * @param props - Propriedades do layout.
 * @param props.children - Conteúdo da página atual.
 * @returns O documento HTML.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cherryBombOne.variable} ${mulish.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <PinkHubProvider jobIds={jobIds}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </PinkHubProvider>
      </body>
    </html>
  );
}
