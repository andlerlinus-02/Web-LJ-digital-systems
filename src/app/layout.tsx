import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LayoutShell } from "@/components/LayoutShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LJ Digital Systems | Webauftritt & KI-Kundensupport im Taunus",
    template: "%s | LJ Digital Systems",
  },
  description:
    "Lokaler Web- und KI-Service von Linus & Jasper im Taunus und Raum Frankfurt: Website-Redesign, quellentreuer KI-Kundensupport (RAG), E-Mail-Entwürfe mit 1-Klick-Freigabe sowie SEO & DSGVO-Basis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#0f1b33]">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
