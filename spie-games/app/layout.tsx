import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../app/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SPIE-Games",
  description: "Dashboard y plataforma SPIE-Games",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Navbar global */}
        <Navbar />

        {/* Contenido de cada página */}
        <main className="mt-4">{children}</main>
      </body>
          {/* Footer */}
      <footer className="w-full bg-black text-red-500 text-center py-4 mt-12 border-t border-red-700">
        © 2026 Capítulo SPIE EAFIT. Todos los derechos reservados.
      </footer>
    </html>
  );
}