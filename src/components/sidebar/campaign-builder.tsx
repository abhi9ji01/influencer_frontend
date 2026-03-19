"use client";

import { useState } from "react";
import {
  Target, Wallet, MapPin, Sparkles, ChevronDown, Eye, Users, Zap, ArrowRight, X
} from "lucide-react";
import { useStore } from "@/store";
import { cn, GOAL_META, fmt, fmtCurrency, NICHES, CITIES, AGE_GROUPS, BUDGET_PRESETS } from "@/lib/utils";
import type { CampaignGoal } from "@/types";
import { getAIRec } from "@/lib/data";

interface Props { onFindCreators: () => void; }

export function CampaignBuilderSidebar({ onFindCreators }: Props) {
  const { draft, setDraft, shortlist, clearShortlist } = useStore();
  const [budgetInput, setBudgetInput] = useState(draft.budget?.toString() || "");
  const [collapsed, setCollapsed] = useState({ goal: false, audience: false, budget: false });

  const rec = (draft.budget && draft.budget > 0 && draft.goal) ? getAIRec(draft) : null;

  const toggle = (k: keyof typeof collapsed) =>
    setCollapsed((p) => ({ ...p, [k]: !p[k] }));

  const handleBudget = (val: string) => {
    setBudgetInput(val);
    const n = parseInt(val);
    if (!isNaN(n) && n > 0) setDraft({ budget: n });
  };

  const canFind = !!(draft.goal && draft.budget && draft.location && draft.niche);

  return (
    <aside className="w-[272px] shrink-0 bg-card border-r border-border flex flex-col h-[calc(100vh-56px)] sticky top-14 overflow-y-auto scrollbar-hide">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg grad-primary flex items-center justify-center">
              <Target className="w-3.5 h-3.5 text-white" />
            </div>
            <h2 className="font-black text-[15px] tracking-tight-2">Campaign Builder</h2>
          </div>
          {shortlist.length > 0 && (
            <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">
              {shortlist.length} shortlisted
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Build your influencer campaign and find best creators for your needs.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-5">
        {/* ── Campaign Goal ─────────────────────── */}
        <section>
          <button
            className="flex items-center justify-between w-full mb-2.5"
            onClick={() => toggle("goal")}
          >
            <span className="text-xs font-black uppercase tracking-wider text-foreground">Campaign Goal</span>
            <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground transition-transform", collapsed.goal && "-rotate-180")} />
          </button>

          {!collapsed.goal && (
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(GOAL_META) as CampaignGoal[]).map((key) => {
                const meta = GOAL_META[key];
                return (
                  <button
                    key={key}
                    onClick={() => setDraft({ goal: key })}
                    className={cn(
                      "flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-xs font-semibold transition-all",
                      draft.goal === key
                        ? "border-primary bg-primary/8 text-primary"
                        : "border-border hover:border-primary/30 hover:bg-muted/60 text-foreground/80"
                    )}
                  >
                    <span className="text-base leading-none">{meta.icon}</span>
                    <span className="leading-tight">{meta.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Audience Target ───────────────────── */}
        <section>
          <button
            className="flex items-center justify-between w-full mb-2.5"
            onClick={() => toggle("audience")}
          >
            <span className="text-xs font-black uppercase tracking-wider text-foreground">Audience Target</span>
            <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground transition-transform", collapsed.audience && "-rotate-180")} />
          </button>

          {!collapsed.audience && (
            <div className="space-y-3">
              {/* Age */}
              <div>
                <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">Age Group</p>
                <div className="flex gap-1.5 flex-wrap">
                  {AGE_GROUPS.map((ag) => (
                    <button
                      key={ag}
                      onClick={() => setDraft({ ageGroup: ag })}
                      className={cn(
                        "text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1",
                        draft.ageGroup === ag
                          ? "border-primary bg-primary/8 text-primary"
                          : "border-border hover:border-primary/30 text-muted-foreground"
                      )}
                    >
                      {ag === "18–24" && <Users className="w-3 h-3" />}
                      {ag}
                    </button>
                  ))}
                </div>
              </div>

              {/* City */}
              <div>
                <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">City</p>
                <div className="flex gap-1.5 flex-wrap">
                  {CITIES.slice(0, 4).map((city) => (
                    <button
                      key={city}
                      onClick={() => setDraft({ location: city })}
                      className={cn(
                        "text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1",
                        draft.location === city
                          ? "border-primary bg-primary/8 text-primary"
                          : "border-border hover:border-primary/30 text-muted-foreground"
                      )}
                    >
                      <MapPin className="w-3 h-3" />
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Niche */}
              <div>
                <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">Niche</p>
                <div className="flex gap-1.5 flex-wrap">
                  {NICHES.slice(0, 6).map((n) => (
                    <button
                      key={n}
                      onClick={() => setDraft({ niche: n })}
                      className={cn(
                        "text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all",
                        draft.niche === n
                          ? "border-primary bg-primary/8 text-primary"
                          : "border-border hover:border-primary/30 text-muted-foreground"
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ── Budget & Recommendation ───────────── */}
        <section>
          <button
            className="flex items-center justify-between w-full mb-2.5"
            onClick={() => toggle("budget")}
          >
            <span className="text-xs font-black uppercase tracking-wider text-foreground">Budget & Recommendation</span>
            <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground transition-transform", collapsed.budget && "-rotate-180")} />
          </button>

          {!collapsed.budget && (
            <div className="space-y-3">
              {/* Budget input */}
              <div>
                <p className="text-[10px] text-muted-foreground font-semibold mb-1.5">Your Budget</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">₹</span>
                  <input
                    type="number"
                    value={budgetInput}
                    onChange={(e) => handleBudget(e.target.value)}
                    placeholder="10,000"
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold bg-muted rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {BUDGET_PRESETS.slice(0, 4).map((p) => (
                    <button
                      key={p}
                      onClick={() => handleBudget(p.toString())}
                      className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-all",
                        draft.budget === p
                          ? "border-primary bg-primary text-white"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {fmtCurrency(p)}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI strategy recommendation */}
              {rec && (
                <div className="rounded-xl border border-accent/20 bg-accent/5 p-3 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    <span className="text-[11px] font-black text-accent uppercase tracking-wider">AI Recommendation</span>
                  </div>
                  <p className="text-xs font-semibold">{rec.mix}</p>

                  {/* Creator mix chips */}
                  <div className="flex gap-1.5 flex-wrap">
                    {rec.creatorIds.slice(0, 4).map((id) => {
                      const tier = (() => {
                        const found = (typeof window !== "undefined" ? require("@/lib/data").CREATORS : []).find((c: { id: string; tier: string }) => c.id === id);
                        return found?.tier || "micro";
                      })();
                      const colors: Record<string, string> = { nano: "bg-emerald-100 text-emerald-700", micro: "bg-sky-100 text-sky-700", mid: "bg-violet-100 text-violet-700" };
                      return (
                        <span key={id} className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", colors[tier] || "bg-muted text-muted-foreground")}>
                          {tier === "micro" ? "Micro" : tier === "mid" ? "Mid" : "Nano"}
                        </span>
                      );
                    })}
                  </div>

                  {/* AI checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-3.5 h-3.5 accent-primary" />
                    <span className="text-[11px] text-muted-foreground">Let AI Recommend Creators</span>
                  </label>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-border/50">
                    {[
                      { icon: <Eye className="w-3 h-3" />, val: rec.impressions, label: "Est. Reach" },
                      { icon: <Users className="w-3 h-3" />, val: `${fmt(Math.round(rec.reach * 0.05))}+`, label: "Alloc. budget" },
                      { icon: <Zap className="w-3 h-3" />, val: `${rec.creatorIds.length}+`, label: "Creators" },
                    ].map(({ icon, val, label }) => (
                      <div key={label} className="text-center">
                        <div className="flex items-center justify-center gap-0.5 text-muted-foreground mb-0.5">{icon}</div>
                        <p className="text-xs font-black">{val}</p>
                        <p className="text-[9px] text-muted-foreground">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* CTA */}
      <div className="p-4 border-t border-border">
        {shortlist.length > 0 && (
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">{shortlist.length} creator{shortlist.length > 1 ? "s" : ""} shortlisted</span>
            <button onClick={clearShortlist} className="text-[10px] text-destructive hover:underline flex items-center gap-0.5">
              <X className="w-3 h-3" />Clear
            </button>
          </div>
        )}
        <button
          onClick={onFindCreators}
          disabled={!canFind}
          className={cn(
            "w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl text-sm transition-all",
            canFind
              ? "grad-primary text-white hover:opacity-90 active:scale-[0.99] sh-card"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          <Sparkles className="w-4 h-4" />
          Find Creators
          {canFind && <ArrowRight className="w-4 h-4" />}
        </button>
        {!canFind && (
          <p className="text-[10px] text-muted-foreground text-center mt-1.5">
            Fill goal, budget, city & niche to continue
          </p>
        )}
      </div>
    </aside>
  );
}
