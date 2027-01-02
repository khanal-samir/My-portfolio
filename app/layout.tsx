import type { Metadata } from "next";
import { JetBrains_Mono, Mukta, Yatra_One } from "next/font/google";
import "./globals.css";
import Intro from "@/app/components/intro";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import ThemeProvider from "@/app/providers";

// Yatra One is drawn from hand-painted Indian railway signs, and covers
// Devanagari and Latin in the same hand.
const yatra = Yatra_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samir Khanal",
  description:
    "Full-stack developer specializing in modern web technologies. Building scalable applications with React, TypeScript, and Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${yatra.variable} ${mukta.variable} ${jetbrainsMono.variable} font-body relative min-h-screen overflow-x-clip text-[17px] antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <noscript>
            <style>{"#intro{display:none}"}</style>
          </noscript>
          <Intro />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
