"use client";

import {
  BarChart2, Calendar, Clock, TrendingUp, Search,
  Filter, Plus, Trash2, Edit3, ChevronRight, Zap,
} from "lucide-react";
import { useStore } from "@/store";
import { fmtCurrency, cn, GOAL_META } from "@/lib/utils";
import type { Campaign } from "@/types";

const STATUS_STYLE: Record<Campaign["status"], { label: string; tw: string }> = {
  draft:           { label: "Draft",          tw: "bg-muted text-muted-foreground" },
  requesting:      { label: "Requesting",     tw: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400" },
  negotiating:     { label: "Negotiating",    tw: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400" },
  payment_pending: { label: "Payment Pending", tw: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400" },
  active:          { label: "Active",         tw: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400" },
  completed:       { label: "Completed",      tw: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400" },
};

export function CampaignListScreen() {
  const { campaigns, setScreen, resetDraft } = useStore();

  const sorted = [...campaigns].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto px-5 py-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between anim-fade">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BarChart2 className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Campaign Management</span>
            </div>
            <h1 className="text-2xl font-black tracking-tightest">Your Campaigns</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{campaigns.length} total campaigns</p>
          </div>
          <button
            onClick={() => { resetDraft(); setScreen("discover"); }}
            className="flex items-center gap-1.5 grad-primary text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 transition-all"
          >
            <Plus className="w-4 h-4" />
            New Campaign
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total", val: campaigns.length, color: "text-foreground", bg: "bg-muted/50" },
            { label: "Active", val: campaigns.filter((c) => c.status === "active" || c.status === "negotiating" || c.status === "requesting").length, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-500/10" },
            { label: "Pending Payment", val: campaigns.filter((c) => c.status === "payment_pending").length, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
            { label: "Completed", val: campaigns.filter((c) => c.status === "completed").length, color: "text-violet-600", bg: "bg-violet-50 dark:bg-violet-500/10" },
          ].map(({ label, val, color, bg }) => (
            <div key={label} className={cn("rounded-xl p-4 text-center", bg)}>
              <p className={cn("text-2xl font-black tracking-tightest", color)}>{val}</p>
              <p className="text-[11px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Campaign List */}
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <BarChart2 className="w-12 h-12 text-muted-foreground/20 mb-4" />
            <h2 className="font-black text-lg tracking-tight-2 mb-2">No campaigns yet</h2>
            <p className="text-sm text-muted-foreground mb-6">Create your first campaign to get started!</p>
            <button
              onClick={() => { resetDraft(); setScreen("discover"); }}
              className="grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl"
            >
              Create Campaign
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map((camp, i) => {
              const goalMeta = camp.goal ? GOAL_META[camp.goal] : null;
              return (
                <div key={camp.id} className={`bg-card border border-border rounded-2xl sh-card overflow-hidden anim-up d${(i % 6) + 1}`}>
                  <div className="p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl grad-primary flex items-center justify-center text-white text-lg shrink-0">
                      {goalMeta?.icon || "🎯"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-sm truncate">{camp.name}</h3>
                        <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", STATUS_STYLE[camp.status].tw)}>
                          {STATUS_STYLE[camp.status].label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-[11px] text-muted-foreground">
                        {goalMeta && <span>{goalMeta.label}</span>}
                        {camp.budget && <span>Budget: {fmtCurrency(camp.budget)}</span>}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(camp.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
