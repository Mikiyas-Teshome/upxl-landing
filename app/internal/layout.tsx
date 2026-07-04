import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

import { buildPageMetadata } from "@/lib/fable/seo";

import "@/styles/internal.css";

export const metadata: Metadata = buildPageMetadata({
  title: "UPXL Internal",
  description: "Internal waitlist admin dashboard.",
  path: "/internal",
  noIndex: true,
});

export default function InternalRootLayout({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <div className="internal-shell">{children}</div>
    </SessionProvider>
  );
}
