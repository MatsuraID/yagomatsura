import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yago Matsura — Dev & Law",
  description:
    "Building at the intersection of software and law. Desenvolvedor e estudante de Direito em Maringá, BR.",
  metadataBase: new URL("https://yagomatsura.dev"),
  openGraph: {
    title: "Yago Matsura — Dev & Law",
    description:
      "Building at the intersection of software and law. Desenvolvedor e estudante de Direito em Maringá, BR.",
    url: "https://yagomatsura.dev",
    siteName: "Yago Matsura",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Yago Matsura — Dev & Law" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yago Matsura — Dev & Law",
    description:
      "Building at the intersection of software and law. Desenvolvedor e estudante de Direito em Maringá, BR.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased grain">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
