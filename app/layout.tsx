
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parfums de Marly | L'élégance en héritage",
  description: "Découvrez l'univers de Parfums de Marly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
