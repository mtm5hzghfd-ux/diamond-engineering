import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "DIAMOND | Engineering & Construction",
  description: "Ingeniería, construcción e inteligencia artificial para infraestructura sostenible.",
  metadataBase: new URL("https://diamond.global"),
  alternates: { languages: { es: "/es", en: "/en", fr: "/fr", zh: "/zh", ja: "/ja" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${inter.variable} ${manrope.variable}`}><body>{children}</body></html>;
}
