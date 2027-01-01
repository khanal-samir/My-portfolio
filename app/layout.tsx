import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Jost } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/app/providers";

// Jost carries the printed faceplate lettering, Atkinson the reading text
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-face",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samir Khanal",
  description:
    "Full-stack developer specializing in modern web technologies. Building scalable applications with React, TypeScript, and Node.js.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${atkinson.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        {/* Before first paint: without this class every station is stacked */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
