import type { Metadata } from "next";

import { MotionProvider } from "@/components/providers/MotionProvider";
import { fontVariables } from "@/lib/fonts";
import { SITE } from "@/lib/constants";

import "./globals.css";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full scroll-smooth`} suppressHydrationWarning>
      <body className="min-h-full font-body antialiased" suppressHydrationWarning>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
