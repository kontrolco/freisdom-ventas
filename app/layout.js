import { Geist } from "next/font/google";
import "./globals.css";

// Una sola familia tipográfica, como pide la marca.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "FREISDOM · Ventas",
  description: "Seguimiento comercial interno",
  // Esta herramienta no se comparte ni se indexa. Es de uso interno.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
