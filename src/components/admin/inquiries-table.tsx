"use client";

import { useState } from "react";
import { toast, toastError } from "@/components/ui/toaster";
import { formatDate } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESOLVED";
  adminNotes: string | null;
  createdAt: Date;
};

const statusColors: Record<string, string> = {
  NEW: "#ef4444",
  IN_PROGRESS: "#f59e0b",
  RESOLVED: "#F07000",
};

export function InquiriesTable({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("ALL");

  const filtered = filter === "ALL" ? inquiries : inquiries.filter((i) => i.status === filter);

  const updateStatus = async (id: string, status: string) => {
    setSaving(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        // Unedited notes are undefined, so they are left out and the saved ones stay.
        body: JSON.stringify({ status, adminNotes: notes[id] }),
      }).catch(() => null);
      if (res?.ok) {
        const updated = await res.json();
        setInquiries((prev) => prev.map((i) => (i.id === id ? updated : i)));
        toast({ title: "Status updated", variant: "success" });
      } else {
        await toastError(res);
      }
    } finally {
      setSaving(null);
    }
  };

  const saveNotes = async (id: string) => {
    setSaving(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: notes[id] }),
      }).catch(() => null);
      if (res?.ok) {
        const updated = await res.json();
        setInquiries((prev) => prev.map((i) => (i.id === id ? updated : i)));
        toast({ title: "Notes saved", variant: "success" });
      } else {
        await toastError(res);
      }
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex gap-2">
        {["ALL", "NEW", "IN_PROGRESS", "RESOLVED"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === s
                ? "bg-[#D44500] text-white"
                : "bg-[#111827] text-[#9ca3af] hover:text-white border border-[#1f2937]"
            }`}
          >
            {s === "ALL" ? "All" : s.replace("_", " ")}
            {s === "NEW" && (
              <span className="ml-1.5 inline-block w-2 h-2 rounded-full bg-[#ef4444]" />
            )}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] overflow-hidden">
        <div className="divide-y divide-[#1f2937]">
          {filtered.map((inq) => (
            <div key={inq.id} className="p-5">
              <div
                className="flex items-start justify-between cursor-pointer"
                onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: `${statusColors[inq.status]}20`, color: statusColors[inq.status] }}
                    >
                      {inq.status.replace("_", " ")}
                    </span>
                    <span className="text-xs text-[#6b7280]">{formatDate(inq.createdAt)}</span>
                  </div>
                  <p className="font-semibold text-white">{inq.subject}</p>
                  <p className="text-sm text-[#9ca3af] mt-0.5">
                    {inq.name} · {inq.email}
                    {inq.phone && ` · ${inq.phone}`}
                  </p>
                </div>
                <button className="shrink-0 ml-4 text-[#6b7280]">
                  {expanded === inq.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {expanded === inq.id && (
                <div className="mt-4 space-y-4 border-t border-[#1f2937] pt-4">
                  <div className="rounded-lg bg-[#0a0f1e] p-4">
                    <p className="text-sm text-[#d1d5db] leading-relaxed">{inq.message}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-[#9ca3af]">Status:</span>
                    {["NEW", "IN_PROGRESS", "RESOLVED"].map((s) => (
                      <button
                        key={s}
                        disabled={saving === inq.id}
                        onClick={() => updateStatus(inq.id, s)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors border ${
                          inq.status === s
                            ? "border-[#D44500] text-[#60a5fa] bg-[#D44500]/10"
                            : "border-[#1f2937] text-[#6b7280] hover:text-white hover:border-[#374151]"
                        }`}
                      >
                        {s.replace("_", " ")}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-[#9ca3af]">Admin Notes</label>
                    <textarea
                      className="w-full rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm p-3 resize-none focus:outline-none focus:border-[#D44500] transition-colors"
                      rows={3}
                      placeholder="Add internal notes..."
                      defaultValue={notes[inq.id] ?? inq.adminNotes ?? ""}
                      onChange={(e) => setNotes((prev) => ({ ...prev, [inq.id]: e.target.value }))}
                    />
                    <button
                      onClick={() => saveNotes(inq.id)}
                      disabled={saving === inq.id}
                      className="px-4 py-1.5 rounded-lg bg-[#D44500] text-white text-xs font-medium hover:bg-[#B83C00] disabled:opacity-50 transition-colors"
                    >
                      {saving === inq.id ? "Saving…" : "Save Notes"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
