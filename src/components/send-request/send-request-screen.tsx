"use client";

import { useState } from "react";
import { FileText, ArrowRight, Clock, Rss } from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { DeliverableType } from "@/types";

const DELIVERABLE_OPTIONS: { type: DeliverableType; label: string; icon: string }[] = [
  { type: "reel",  label: "Reel",  icon: "🎬" },
  { type: "story", label: "Story", icon: "📸" },
  { type: "post",  label: "Post",  icon: "🖼️" },
];

export function SendRequestScreen() {
  const { shortlist, sendProposals } = useStore();
  const [brief, setBrief] = useState("");
  const [timeline, setTimeline] = useState("");
  const [deliverables, setDeliverables] = useState<DeliverableType[]>(["reel"]);

  const toggleDel = (t: DeliverableType) =>
    setDeliverables((d) => d.includes(t) ? d.filter((x) => x !== t) : [...d, t]);

  const shortlisted = shortlist.map((id) => CREATORS.find((c) => c.id === id)!).filter(Boolean);

  const canSend = brief.trim().length > 10 && timeline.trim().length > 2 && deliverables.length > 0;

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-2xl mx-auto px-5 py-8">
        <div className="flex items-center gap-2 mb-1">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Campaign Request</span>
        </div>
        <h1 className="text-2xl font-black tracking-tightest mb-1">Send your brief</h1>
        <p className="text-sm text-muted-foreground mb-6">
          This will be sent to {shortlisted.length} creator{shortlisted.length > 1 ? "s" : ""}. Be specific about what you want.
        </p>

        {/* Creator chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {shortlisted.map((c) => (
            <div key={c.id} className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-1.5 sh-card">
              <div className="w-5 h-5 rounded-full text-white text-[9px] font-black flex items-center justify-center" style={{ backgroundColor: c.headerColor }}>
                {c.initials}
              </div>
              <span className="text-xs font-semibold">{c.name}</span>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
          <div className="p-6 space-y-5">
            {/* Campaign brief */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider mb-2 text-muted-foreground">Campaign Brief *</label>
              <textarea
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                rows={5}
                placeholder="Describe your campaign, brand values, key message, dos and don'ts... The more specific, the better the match."
                className="w-full px-4 py-3 text-sm bg-muted rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none resize-none transition-all placeholder:text-muted-foreground/50"
              />
              <p className="text-[10px] text-muted-foreground mt-1">{brief.length} chars · Minimum 10</p>
            </div>

            {/* Deliverables */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider mb-2 text-muted-foreground">Deliverables *</label>
              <div className="flex gap-2 flex-wrap">
                {DELIVERABLE_OPTIONS.map(({ type, label, icon }) => (
                  <button
                    key={type}
                    onClick={() => toggleDel(type)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all",
                      deliverables.includes(type)
                        ? "border-primary bg-primary/8 text-primary"
                        : "border-border hover:border-primary/30 text-muted-foreground"
                    )}
                  >
                    <span>{icon}</span>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider mb-2 text-muted-foreground">
                <Clock className="w-3 h-3 inline mr-1" />
                Timeline *
              </label>
              <input
                type="text"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder="e.g. Content needed by March 30, 2026"
                className="w-full px-4 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
              />
            </div>

            {/* Platform note */}
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-3">
              <Rss className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-amber-800 leading-relaxed">
                <strong>Creator handles are hidden</strong> until you confirm & pay for protection. 
                All negotiation happens within this platform.
              </p>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-border bg-muted/30 flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Sending to <strong>{shortlisted.length}</strong> creator{shortlisted.length > 1 ? "s" : ""}
            </p>
            <button
              disabled={!canSend}
              onClick={() => sendProposals(brief, timeline, deliverables)}
              className={cn(
                "flex items-center gap-2 font-bold px-6 py-2.5 rounded-xl text-sm transition-all",
                canSend
                  ? "grad-primary text-white hover:opacity-90 active:scale-95 sh-card"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              <ArrowRight className="w-4 h-4" />
              Send to Creators
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
