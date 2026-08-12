import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Maria Julia Felix | Desenvolvedora Full-Stack & IA",
  description: "Portfólio de Maria Julia Siqueira Felix — Desenvolvedora Full-Stack e Inteligência Artificial. Experiência com visão computacional, chatbots, deep learning e desenvolvimento web.",
  keywords: ["desenvolvedora", "full-stack", "inteligência artificial", "react", "next.js", "python", "yolo", "opencv", "maria julia felix"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var theme = localStorage.getItem('theme');
            if (theme === 'light') {
              document.documentElement.classList.remove('dark');
            } else {
              document.documentElement.classList.add('dark');
            }
          })();
        `}} />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
