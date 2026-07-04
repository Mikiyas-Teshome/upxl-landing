import { Suspense } from "react";

import InternalLoginClient from "./LoginClient";

export default function InternalLoginPage() {
  return (
    <Suspense fallback={<div className="internal-login-page">Loading…</div>}>
      <InternalLoginClient />
    </Suspense>
  );
}
