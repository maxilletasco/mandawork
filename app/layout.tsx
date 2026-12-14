import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Mandawork",
  description: "Cursos, trilhas e laboratórios para estudantes de tecnologia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
  <head>
    <script
      dangerouslySetInnerHTML={{
        __html: `try { document.documentElement.dataset.theme = localStorage.getItem("tema") || "light" } catch (e) {}`,
      }}
    />
  </head>
  <body>{children}</body>
</html>
  );
}
