import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { InternalHeader } from "@/components/internal/InternalHeader";

export default async function InternalDashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/internal/login");

  return (
    <>
      <InternalHeader email={session.user.email ?? ""} />
      <main className="internal-main">{children}</main>
    </>
  );
}
