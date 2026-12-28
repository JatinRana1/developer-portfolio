"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "./Actions";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("Couldn’t copy. Select the email address above and copy it manually.");
    }
  }
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={copy}><Copy size={16} aria-hidden /> Copy email</Button>
      <span role="status" className="text-sm text-muted">{status}</span>
    </div>
  );
}
