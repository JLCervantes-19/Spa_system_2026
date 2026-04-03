import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPA LUXURY - Encuentra tu Equilibrio Interior",
  description: "Experimenta la armonía perfecta entre cuerpo y mente en un espacio diseñado para tu bienestar",
  keywords: "spa, bienestar, relajación, terapias, masajes, belleza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
