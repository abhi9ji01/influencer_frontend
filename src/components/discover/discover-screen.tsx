"use client";

import { useState } from "react";
import { Sparkles, SlidersHorizontal, LayoutGrid, LayoutList, Star, Filter } from "lucide-react";
import { useStore } from "@/store";
import { CreatorCard } from "@/components/cards/creator-card";
import { CREATORS, getAIRec } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Creator } from "@/types";

const SORT_OPTIONS = [
  { label: "Best Match", val: "match" },
  { label: "Engagement", val: "engagement" },
  { label: "Followers",  val: "followers" },
  { label: "Price: Low", val: "price_asc" },
  { label: "Price: High",val: "price_desc" },
  { label: "Top Rated",  val: "rating" },
];

function sortCreators(list: Creator[], sort: string): Creator[] {
  const arr = [...list];
  switch (sort) {
    case "engagement":  return arr.sort((a, b) => b.engagementRate - a.engagementRate);
    case "followers":   return arr.sort((a, b) => b.followers - a.followers);
    case "price_asc":   return arr.sort((a, b) => a.priceMin - b.priceMin);
    case "price_desc":  return arr.sort((a, b) => b.priceMax - a.priceMax);
    case "rating":      return arr.sort((a, b) => b.rating - a.rating);
    default:            return arr.sort((a, b) => (a.fit === "high" ? -1 : 1) - (b.fit === "high" ? -1 : 1));
  }
}

export function DiscoverScreen() {
  const { draft, shortlist, setScreen, commitCampaign } = useStore();
  const [sort, setSort] = useState("match");
  const [cols, setCols] = useState<2 | 3>(2);
  const [page, setPage] = useState(0);

  const rec = (draft.goal && draft.budget) ? getAIRec(draft) : null;
  const recCreators = rec ? rec.creatorIds.map((id) => CREATORS.find((c) => c.id === id)!).filter(Boolean) : CREATORS.slice(0, 4);
  const allSorted = sortCreators(CREATORS, sort);
  const perPage = cols === 2 ? 6 : 9;
  const pageCreators = allSorted.slice(page * perPage, page * perPage + perPage);
  const totalPages = Math.ceil(allSorted.length / perPage);

  const handleSendRequest = () => {
    const camp = commitCampaign();
    void camp;
    setScreen("send_request");
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-[900px] mx-auto px-5 py-6 space-y-8">

        {/* ── Recommended For You ──────────────────── */}
        <section className="anim-fade">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h2 className="font-black text-lg tracking-tight-2">Recommended For You</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground bg-muted px-2.5 py-1 rounded-full font-semibold">
                {recCreators.length} matched
              </span>
              {recCreators.length > 2 && (
                <div className="flex items-center gap-1">
                  <button className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-[10px] hover:bg-muted">‹</button>
                  <button className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-[10px] hover:bg-muted">›</button>
                </div>
              )}
            </div>
          </div>

          {rec && (
            <div className="mb-3 px-3 py-2 bg-accent/5 border border-accent/15 rounded-xl flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-accent shrink-0" />
              <p className="text-xs font-semibold text-accent/90">
                AI Strategy: <span className="font-normal text-foreground/70">{rec.mix}</span>
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recCreators.slice(0, 4).map((creator, i) => (
              <div key={creator.id} className={`anim-up d${i + 1}`}>
                <CreatorCard creator={creator} highlight />
              </div>
            ))}
          </div>
        </section>

        {/* ── Discover All Creators ────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" />
              <h2 className="font-black text-lg tracking-tight-2">Discover Creators</h2>
              <span className="text-[11px] text-muted-foreground bg-muted px-2.5 py-1 rounded-full font-semibold">
                {CREATORS.length} total
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Sort */}
              <div className="flex items-center gap-0.5 bg-muted/60 rounded-xl p-1 overflow-x-auto scrollbar-hide">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => setSort(opt.val)}
                    className={cn(
                      "text-[11px] font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-all",
                      sort === opt.val
                        ? "bg-card shadow-sm text-foreground font-bold"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Grid toggle */}
              <div className="flex items-center gap-0.5 bg-muted/60 rounded-xl p-1">
                <button
                  onClick={() => setCols(2)}
                  className={cn("p-1.5 rounded-lg transition-all", cols === 2 ? "bg-card sh-card text-foreground" : "text-muted-foreground")}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setCols(3)}
                  className={cn("p-1.5 rounded-lg transition-all", cols === 3 ? "bg-card sh-card text-foreground" : "text-muted-foreground")}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className={cn(
            "grid gap-4",
            cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}>
            {pageCreators.map((creator, i) => (
              <div key={creator.id} className={`anim-up d${(i % 6) + 1}`}>
                <CreatorCard creator={creator} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold disabled:opacity-40 hover:bg-muted transition-all"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={cn(
                    "w-8 h-8 rounded-lg text-xs font-bold transition-all",
                    page === i ? "grad-primary text-white" : "border border-border hover:bg-muted"
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold disabled:opacity-40 hover:bg-muted transition-all"
              >
                Next
              </button>
            </div>
          )}
        </section>

        {/* Shortlist CTA bar — sticky if shortlist has items */}
        {shortlist.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-card border border-border rounded-2xl sh-float px-5 py-3 z-40 anim-up">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {shortlist.slice(0, 3).map((id) => {
                  const c = CREATORS.find((cr) => cr.id === id)!;
                  return (
                    <div key={id} className="w-7 h-7 rounded-full border-2 border-card flex items-center justify-center text-white text-[9px] font-black" style={{ backgroundColor: c.headerColor }}>
                      {c.initials}
                    </div>
                  );
                })}
              </div>
              <span className="text-sm font-bold">{shortlist.length} creator{shortlist.length > 1 ? "s" : ""} shortlisted</span>
            </div>
            <button
              onClick={handleSendRequest}
              className="flex items-center gap-1.5 grad-primary text-white text-xs font-bold px-4 py-2 rounded-xl hover:opacity-90 active:scale-95 transition-all"
            >
              <Star className="w-3.5 h-3.5" />
              Send Campaign Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
