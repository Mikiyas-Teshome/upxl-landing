import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { fontVariables } from "@/lib/fonts";
import { HOME_METADATA } from "@/lib/fable/seo";

import "./globals.css";
import "@/styles/fable.css";

export const metadata: Metadata = {
  ...HOME_METADATA,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7faf8" },
    { media: "(prefers-color-scheme: dark)", color: "#050807" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',d)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM content index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM full corpus" />
        <link rel="alternate" type="text/plain" href="/ai.txt" title="AI crawler pointer" />
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="min-h-full antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
