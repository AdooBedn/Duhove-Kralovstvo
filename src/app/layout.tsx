import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dúhové Kráľovstvo",
  description: "Bezpečné miesto, kde vaše detičky objavujú svet hravou formou.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sk">
      <body className="min-h-screen bg-gradient-to-r from-pink-200 via-purple-200 to-green-200 text-gray-800">
        {children}
      </body>
    </html>
  );
}
