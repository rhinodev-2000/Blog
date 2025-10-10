import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/ui/FloatingContact";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Portfolio | Full-Stack Developer",
  description: "Professional portfolio showcasing innovative projects and technical expertise. Full-stack developer passionate about creating exceptional digital experiences.",
  keywords: ["Full-Stack Developer", "React", "Node.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Your Name" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Portfolio | Full-Stack Developer",
    description: "Professional portfolio showcasing innovative projects and technical expertise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
