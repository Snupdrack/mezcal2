import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mezcal Espadín | Catálogo Digital - Mezcal Artesanal de Oaxaca",
  description:
    "Mezcal Artesanal Espadín Joven. Elaborado de manera artesanal en pequeños lotes con maguey Espadín maduro. Hecho en Oaxaca, México. 45% Alc. Vol.",
  keywords: [
    "Mezcal",
    "Espadín",
    "Artesanal",
    "Oaxaca",
    "México",
    "Joven",
    "Maguey",
    "Catálogo Digital",
  ],
  icons: {
    icon: "/mezcal-brand.png",
  },
  openGraph: {
    title: "Mezcal Espadín | Mezcal Artesanal de Oaxaca",
    description:
      "Mezcal Artesanal Espadín Joven. 100% Maguey. Hecho en Oaxaca, México.",
    type: "website",
    images: ["/mezcal-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
