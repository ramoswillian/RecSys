import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecSys — E-commerce",
  description: "Vibe-coded e-commerce with real-time recommendations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
