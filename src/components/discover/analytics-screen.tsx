"use client";

import {
  TrendingUp, Eye, Users, IndianRupee, BarChart2,
  ArrowUp, ArrowDown, Star, Target, Zap,
} from "lucide-react";
import { useStore } from "@/store";
import { fmtCurrency, fmt, cn, GOAL_META } from "@/lib/utils";

export function AnalyticsScreen() {
  const { campaigns, payments, conversations, deliverables } = useStore();

  const totalSpend = payments.reduce((sum, p) => sum + p.amount, 0);
  const avgDealSize = payments.length > 0 ? totalSpend / payments.length : 0;

  // Mock data for charts
  const weeklyReach = [12400, 18200, 15800, 22100, 31500, 27800, 35200];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const maxReach = Math.max(...weeklyReach);

  const channelBreakdown = [
    { label: "Instagram Reels", pct: 45, color: "bg-gradient-to-r from-pink-500 to-orange-500" },
    { label: "YouTube Shorts", pct: 30, color: "bg-gradient-to-r from-red-500 to-red-600" },
    { label: "Stories", pct: 15, color: "bg-gradient-to-r from-violet-500 to-purple-600" },
    { label: "Static Posts", pct: 10, color: "bg-gradient-to-r from-blue-500 to-blue-600" },
  ];

  const topCreators = [
    { name: "Ananya Sharma", engagement: "4.3%", reach: "52.5k", roi: "5.2x", color: "#F97316" },
    { name: "Rohan Kapoor", engagement: "3.7%", reach: "86.2k", roi: "4.8x", color: "#EC4899" },
    { name: "Priya Mehta", engagement: "5.8%", reach: "34.1k", roi: "6.1x", color: "#10B981" },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto px-5 py-6 space-y-6">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <BarChart2 className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Analytics</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest">Campaign Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Performance overview across all campaigns</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Reach", value: "163k", change: "+24%", up: true, icon: <Eye className="w-4 h-4" />, bg: "bg-blue-50 dark:bg-blue-500/10", color: "text-blue-600" },
            { label: "Total Spend", value: fmtCurrency(totalSpend || 45000), change: "-8%", up: false, icon: <IndianRupee className="w-4 h-4" />, bg: "bg-emerald-50 dark:bg-emerald-500/10", color: "text-emerald-600" },
            { label: "Creators Used", value: (new Set(conversations.map((c) => c.creatorId)).size || 5).toString(), change: "+2", up: true, icon: <Users className="w-4 h-4" />, bg: "bg-violet-50 dark:bg-violet-500/10", color: "text-violet-600" },
            { label: "Avg. ROI", value: "4.7x", change: "+0.3", up: true, icon: <TrendingUp className="w-4 h-4" />, bg: "bg-amber-50 dark:bg-amber-500/10", color: "text-amber-600" },
          ].map(({ label, value, change, up, icon, bg, color }) => (
            <div key={label} className="bg-card border border-border rounded-2xl sh-card p-4 anim-up">
              <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center mb-2", bg, color)}>{icon}</div>
              <p className="text-xl font-black tracking-tightest">{value}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[11px] text-muted-foreground">{label}</span>
                <span className={cn("text-[10px] font-bold flex items-center gap-0.5", up ? "text-emerald-600" : "text-red-500")}>
                  {up ? <ArrowUp className="w-2.5 h-2.5" /> : <ArrowDown className="w-2.5 h-2.5" />}
                  {change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Reach Chart */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Weekly Reach</h3>
            </div>
            <span className="text-xs text-muted-foreground">Last 7 days</span>
          </div>
          <div className="flex items-end gap-3 h-40">
            {days.map((day, i) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                <p className="text-[9px] font-bold text-muted-foreground">{fmt(weeklyReach[i])}</p>
                <div
                  className={cn("w-full rounded-xl transition-all", i === days.length - 1 ? "grad-primary" : "bg-primary/15")}
                  style={{ height: `${(weeklyReach[i] / maxReach) * 100}%`, minHeight: 8 }}
                />
                <span className="text-[10px] text-muted-foreground font-semibold">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Channel Breakdown */}
          <div className="bg-card border border-border rounded-2xl sh-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Channel Breakdown</h3>
            </div>
            <div className="space-y-3">
              {channelBreakdown.map(({ label, pct, color }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold">{label}</span>
                    <span className="text-xs font-bold text-muted-foreground">{pct}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Creators */}
          <div className="bg-card border border-border rounded-2xl sh-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Top Performing Creators</h3>
            </div>
            <div className="space-y-3">
              {topCreators.map((c, i) => (
                <div key={c.name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/60 transition-colors">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0"
                    style={{ backgroundColor: c.color }}>
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">{c.name}</p>
                    <p className="text-[10px] text-muted-foreground">Eng: {c.engagement} · Reach: {c.reach}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                    <Zap className="w-3 h-3" />
                    {c.roi}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign Performance Table */}
        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
          <div className="px-5 py-3 border-b border-border">
            <h3 className="font-bold text-sm">Campaign Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Campaign</th>
                  <th className="text-right px-3 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Reach</th>
                  <th className="text-right px-3 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Engagement</th>
                  <th className="text-right px-3 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Spend</th>
                  <th className="text-right px-5 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">ROI</th>
                </tr>
              </thead>
              <tbody>
                {(campaigns.length > 0 ? campaigns : [
                  { id: "mock-1", name: "Summer Food Festival", goal: "awareness" as const },
                  { id: "mock-2", name: "Weekend Getaway Promo", goal: "footfall" as const },
                  { id: "mock-3", name: "New Menu Launch", goal: "sales" as const },
                ]).map((camp, i) => (
                  <tr key={camp.id} className="border-b border-border/40 hover:bg-muted/20 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span>{GOAL_META[camp.goal || "awareness"].icon}</span>
                        <span className="font-semibold text-xs">{camp.name}</span>
                      </div>
                    </td>
                    <td className="text-right px-3 py-3 text-xs">{fmt(Math.floor(20000 + Math.random() * 60000))}</td>
                    <td className="text-right px-3 py-3 text-xs">{(3 + Math.random() * 4).toFixed(1)}%</td>
                    <td className="text-right px-3 py-3 text-xs">{fmtCurrency(5000 + Math.floor(Math.random() * 15000))}</td>
                    <td className="text-right px-5 py-3 text-xs font-bold text-emerald-600">{(3 + Math.random() * 4).toFixed(1)}x</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
