"use client";

import { useState } from "react";
import { Sparkles, SlidersHorizontal, LayoutGrid, LayoutList, Star, Filter, Search, X } from "lucide-react";
import { useStore } from "@/store";
import { CreatorCard } from "@/components/cards/creator-card";
import { CreatorDetailModal } from "@/components/cards/creator-detail-modal";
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
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [showFilters, setShowFilters] = useState(false);
  const [detailCreator, setDetailCreator] = useState<Creator | null>(null);

  const rec = (draft.goal && draft.budget) ? getAIRec(draft) : null;
  const recCreators = rec ? rec.creatorIds.map((id) => CREATORS.find((c) => c.id === id)!).filter(Boolean) : CREATORS.slice(0, 4);

  // Filter by search + price
  const filtered = CREATORS.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.niche.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q);
    const matchesPrice = c.priceMin <= priceRange[1] && c.priceMax >= priceRange[0];
    return matchesSearch && matchesPrice;
  });
  const allSorted = sortCreators(filtered, sort);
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
      <div className="max-w-[900px] mx-auto px-5 py-6 space-y-6">

        {/* ── Search Bar ─────────────────────────────── */}
        <div className="anim-fade">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                placeholder="Search creators by name, niche, city, or handle..."
                className="w-full pl-10 pr-8 py-2.5 text-sm bg-card border border-border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-xl border transition-all",
                showFilters ? "border-primary bg-primary/8 text-primary" : "border-border hover:bg-muted text-muted-foreground"
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:block">Filters</span>
            </button>
          </div>

          {/* Expandable filters */}
          {showFilters && (
            <div className="mt-3 p-4 bg-card border border-border rounded-xl space-y-3 anim-scale">
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Price Range (per reel)</label>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-primary">₹</span>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      placeholder="Min"
                      className="w-full pl-7 pr-3 py-2 text-xs font-semibold bg-muted rounded-lg border border-border focus:border-primary outline-none"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">to</span>
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-primary">₹</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 50000])}
                      placeholder="Max"
                      className="w-full pl-7 pr-3 py-2 text-xs font-semibold bg-muted rounded-lg border border-border focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground">{filtered.length} creators match your filters</p>
            </div>
          )}
        </div>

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
              <div key={creator.id} className={`anim-up d${i + 1} cursor-pointer`} onClick={() => setDetailCreator(creator)}>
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
              <div key={creator.id} className={`anim-up d${(i % 6) + 1} cursor-pointer`} onClick={() => setDetailCreator(creator)}>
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

      {/* Creator Detail Modal */}
      {detailCreator && (
        <CreatorDetailModal creator={detailCreator} onClose={() => setDetailCreator(null)} />
      )}
    </div>
  );
}
