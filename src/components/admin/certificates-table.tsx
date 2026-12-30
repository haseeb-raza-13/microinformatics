"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toaster";
import { formatDate } from "@/lib/utils";

interface Row {
  id: string; number: string; recipientName: string; courseTitle: string;
  email: string; issuedAt: string; revoked: boolean; revokedReason: string | null;
}

const action = "rounded-lg border border-[#374151] px-3 py-1.5 text-xs text-white hover:bg-[#1f2937] disabled:opacity-50";

export function CertificatesTable({ certificates }: { certificates: Row[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  const change = async (id: string, body: object, done: string) => {
    setBusy(id);
    try {
      const res = await fetch(`/api/admin/certificates/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        toast({ title: done, variant: "success" });
        router.refresh();
      } else {
        const { error } = await res.json().catch(() => ({ error: undefined }));
        toast({ title: "Not saved", description: error ?? "Please try again.", variant: "error" });
      }
    } catch {
      toast({ title: "Not saved", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setBusy(null);
    }
  };

  const rename = (c: Row) => {
    const name = prompt("Name to print on the certificate", c.recipientName)?.trim();
    if (name && name !== c.recipientName) void change(c.id, { recipientName: name }, "Name corrected");
  };
  const revoke = (c: Row) => {
    const reason = prompt(`Withdraw ${c.number}? The public page will show it as withdrawn. Reason (seen only by admins):`);
    if (reason !== null) void change(c.id, { revoked: true, reason }, "Certificate withdrawn");
  };

  if (certificates.length === 0) {
    return <p className="rounded-xl border border-[#1f2937] bg-[#111827] py-12 text-center text-[#9ca3af]">No certificates to show.</p>;
  }
  return (
    <ul className="space-y-3">
      {certificates.map((c) => (
        <li key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1f2937] bg-[#111827] p-5">
          <div className="min-w-0">
            <p className="font-semibold text-white">{c.recipientName} {c.revoked && <span className="ml-2 rounded-full bg-[#ef4444]/15 px-2 py-0.5 text-xs text-[#fca5a5]">Withdrawn</span>}</p>
            <p className="text-sm text-[#9ca3af]">{c.courseTitle}</p>
            <p className="text-xs text-[#9ca3af] mt-1">{c.number} · {c.email} · {formatDate(c.issuedAt)}</p>
            {c.revokedReason && <p className="text-xs text-[#fca5a5] mt-1">Reason: {c.revokedReason}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            {!c.revoked && <a className={action} href={`/api/certificates/${c.number}`}>Download</a>}
            <button className={action} disabled={busy === c.id} onClick={() => rename(c)}>Correct name</button>
            {c.revoked
              ? <button className={action} disabled={busy === c.id} onClick={() => change(c.id, { revoked: false }, "Certificate restored")}>Restore</button>
              : <button className={action} disabled={busy === c.id} onClick={() => revoke(c)}>Withdraw</button>}
          </div>
        </li>
      ))}
    </ul>
  );
}
