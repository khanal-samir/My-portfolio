import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Shrikhand } from "next/font/google";
import { LayoutGroup } from "motion/react";
import "./globals.css";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import LampLight from "@/app/components/lamp-light";
import ThemeProvider from "@/app/providers";

const display = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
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
        className={`${display.variable} ${body.variable} table-top relative min-h-screen overflow-x-clip font-body text-[17px] antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Without scripts every tray is simply open */}
          <noscript>
            <style>{`.tray-slot{height:auto!important}.tray-clip,.tray{position:static!important;transform:none!important}`}</style>
          </noscript>
          <LampLight />
          <Navbar />
          <LayoutGroup>
            <main className="relative z-10 overflow-x-clip">{children}</main>
            <div className="relative z-10">
              <Footer />
            </div>
          </LayoutGroup>
        </ThemeProvider>
      </body>
    </html>
  );
}
