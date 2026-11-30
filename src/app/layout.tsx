import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/site";
import { FestiveProvider } from "@/components/festive/FestiveProvider";
import { PixelSnow } from "@/components/festive/PixelSnow";

const inter = Inter({ subsets: ["latin"] });

const description = "Portfólio de Maria Julia Felix — Desenvolvedora Full-Stack e IA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maria Julia Felix | Desenvolvedora Full-Stack & IA",
  description,
  openGraph: {
    title: "Maria Julia Felix | Desenvolvedora Full-Stack & IA",
    description,
    url: SITE_URL,
    locale: "pt_BR",
    type: "website",
    images: ["/projects/portifolio.png"],
  },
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
      <body className={`${inter.className} antialiased`}>
        <FestiveProvider>
          {children}
          <PixelSnow />
        </FestiveProvider>
      </body>
    </html>
  );
}
