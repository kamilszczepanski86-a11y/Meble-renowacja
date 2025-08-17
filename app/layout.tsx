import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Meble Art – Renowacja i Meble na Wymiar",
  description: "Renowacja i projektowanie mebli na wymiar",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}