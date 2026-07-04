import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Planos Academy | Educação Corporativa",
  description:
    "A Planos Academy estrutura plataformas, conteúdos, trilhas e programas de aprendizagem para empresas que precisam desenvolver pessoas, fortalecer cultura e sustentar resultados.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} h-full overflow-x-hidden antialiased`}>
      <body className="flex min-h-full w-full flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
