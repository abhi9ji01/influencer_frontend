"use client";

import { Bookmark, ArrowRight, X, Star, Sparkles, TrendingUp } from "lucide-react";
import { useStore } from "@/store";
import { CREATORS, getAIRec } from "@/lib/data";
import { fmt, fmtCurrency, TIER_META, cn } from "@/lib/utils";

export function ShortlistScreen() {
  const { shortlist, removeShortlist, draft, setScreen, commitCampaign } = useStore();
  const shortlisted = shortlist.map((id) => CREATORS.find((c) => c.id === id)!).filter(Boolean);
  const rec = (draft.goal && draft.budget) ? getAIRec(draft) : null;

  const handleSendRequest = () => {
    commitCampaign();
    setScreen("send_request");
  };

  if (shortlisted.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center px-5">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
          <Bookmark className="w-7 h-7 text-muted-foreground/30" />
        </div>
        <h2 className="font-black text-xl tracking-tight-2 mb-2">No creators shortlisted yet</h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-xs">
          Go back to Discover and shortlist creators to compare them side-by-side.
        </p>
        <button
          onClick={() => setScreen("discover")}
          className="grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all"
        >
          Discover Creators
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto px-5 py-6">
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bookmark className="w-4 h-4 text-primary" />
              <h1 className="font-black text-xl tracking-tight-2">Your Shortlist</h1>
            </div>
            <p className="text-sm text-muted-foreground">{shortlisted.length} creator{shortlisted.length > 1 ? "s" : ""} selected · Compare side-by-side</p>
          </div>
          <button
            onClick={handleSendRequest}
            className="flex items-center gap-2 grad-primary text-white font-bold px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all text-sm"
          >
            <Star className="w-4 h-4" />
            Send Campaign Request
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* AI recommendation banner */}
        {rec && (
          <div className="mb-5 p-4 rounded-2xl bg-accent/5 border border-accent/20 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-accent">AI Strategy: {rec.mix}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Estimated reach: {fmt(rec.reach)} · {rec.impressions} impressions
              </p>
            </div>
          </div>
        )}

        {/* Comparison table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden sh-card mb-6">
          {/* Header row */}
          <div className="grid border-b border-border" style={{ gridTemplateColumns: `200px repeat(${shortlisted.length}, 1fr)` }}>
            <div className="p-4 bg-muted/40 text-xs font-black uppercase tracking-wider text-muted-foreground">
              Creator
            </div>
            {shortlisted.map((c) => (
              <div key={c.id} className="p-4 text-center relative border-l border-border">
                <button
                  onClick={() => removeShortlist(c.id)}
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-muted hover:bg-destructive/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-3 h-3 text-muted-foreground" />
                </button>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black mx-auto mb-1.5"
                  style={{ backgroundColor: c.headerColor }}
                >
                  {c.initials}
                </div>
                <p className="font-bold text-sm leading-tight">{c.name}</p>
                <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full mt-1 inline-block", TIER_META[c.tier].tw)}>
                  {TIER_META[c.tier].label}
                </span>
              </div>
            ))}
          </div>

          {/* Data rows */}
          {[
            { label: "Followers",    key: (c: typeof shortlisted[0]) => fmt(c.followers) },
            { label: "Avg. Views",   key: (c: typeof shortlisted[0]) => fmt(c.avgViews) },
            { label: "Engagement",   key: (c: typeof shortlisted[0]) => `${c.engagementRate}%` },
            { label: "Price / Reel", key: (c: typeof shortlisted[0]) => `₹${(c.priceMin / 1000).toFixed(0)}k–${(c.priceMax / 1000).toFixed(0)}k` },
            { label: "Rating",       key: (c: typeof shortlisted[0]) => `⭐ ${c.rating}` },
            { label: "Fit",          key: (c: typeof shortlisted[0]) => c.fit === "high" ? "🟢 High" : c.fit === "medium" ? "🟡 Medium" : "🔴 Low" },
            { label: "Response Rate",key: (c: typeof shortlisted[0]) => `${c.responseRate}%` },
          ].map(({ label, key }, ri) => (
            <div key={label} className={cn("grid border-b border-border last:border-0", ri % 2 === 0 ? "bg-muted/20" : "")}
              style={{ gridTemplateColumns: `200px repeat(${shortlisted.length}, 1fr)` }}>
              <div className="p-3 px-4 text-xs font-semibold text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-3 h-3" />
                {label}
              </div>
              {shortlisted.map((c) => (
                <div key={c.id} className="p-3 text-center text-sm font-bold border-l border-border/50">
                  {key(c)}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSendRequest}
            className="flex items-center gap-2 grad-primary text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-all text-sm sh-card"
          >
            <Star className="w-4 h-4" />
            Send Campaign Request to {shortlisted.length} Creator{shortlisted.length > 1 ? "s" : ""}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
