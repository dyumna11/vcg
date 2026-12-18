import type { Metadata } from "next";

import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dyumna Negi | AI/ML & Software Engineer",
  description: "Portfolio of Dyumna Negi, an AI/ML Engineer and Software Engineer building intelligent systems and full-stack applications.",
  keywords: ["AI", "Machine Learning", "Software Engineer", "Portfolio", "Next.js", "React", "TypeScript", "FastAPI", "PyTorch", "NLP", "Computer Vision"],
  authors: [{ name: "Dyumna Negi" }],
  openGraph: {
    title: "Dyumna Negi | AI/ML & Software Engineer",
    description: "I build scalable AI applications, full-stack products, and intelligent systems that solve real-world problems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dyumna Negi | AI/ML & Software Engineer",
    description: "I build scalable AI applications, full-stack products, and intelligent systems that solve real-world problems.",
  }
};

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${cormorant.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] text-[#0F172A] dark:text-slate-100 font-sans selection:bg-indigo-100 selection:text-indigo-950 dark:selection:bg-indigo-500/35 dark:selection:text-white transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
