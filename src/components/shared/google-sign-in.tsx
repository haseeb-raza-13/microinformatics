"use client";

import { useEffect, useState } from "react";
import { getProviders, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

/** Shows nothing unless Google sign-in is set up on the server. */
export function GoogleSignIn({ callbackUrl, divider }: { callbackUrl: string; divider: string }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    getProviders().then((providers) => setEnabled(!!providers?.google));
  }, []);
  if (!enabled) return null;

  return (
    <>
      <Button variant="outline" className="w-full" onClick={() => signIn("google", { callbackUrl })}>
        <span className="text-base font-bold">G</span>
        Continue with Google
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-line" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-3 text-muted">{divider}</span>
        </div>
      </div>
    </>
  );
}
