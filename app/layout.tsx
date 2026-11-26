import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consulta de notas · Prof. Jorge Gómez Rojas",
  description: "Consulta individual de notas con código y clave personal.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="cabecera">
          <div className="ancho">
            <small>Universidad del Magdalena · Facultad de Ingeniería</small>
            <h1>Consulta de notas</h1>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
