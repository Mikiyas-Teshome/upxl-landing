"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/fable/ThemeToggle";

type InternalHeaderProps = {
  email: string;
};

export function InternalHeader({ email }: InternalHeaderProps) {
  return (
    <header className="internal-header">
      <div className="internal-header-inner">
        <Link href="/internal" className="internal-brand">
          <Image src="/logo.svg" alt="" width={72} height={22} className="internal-brand-logo" />
          <span>Internal</span>
        </Link>
        <div className="internal-header-actions">
          <span className="internal-header-email">{email}</span>
          <ThemeToggle />
          <button type="button" className="internal-btn-ghost" onClick={() => signOut({ callbackUrl: "/internal/login" })}>
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
