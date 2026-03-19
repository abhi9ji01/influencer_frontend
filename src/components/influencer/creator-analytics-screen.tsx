"use client";

import {
  BarChart2, TrendingUp, Eye, Users, Heart,
  ArrowUp, ArrowDown, Target, Zap, Instagram, Youtube,
} from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { fmt, cn } from "@/lib/utils";

export function CreatorAnalyticsScreen() {
  const { activeCreatorId, conversations, deliverables, payments } = useStore();
  const creator = CREATORS.find((c) => c.id === activeCreatorId)!;

  // Simulated data
  const weeklyViews = [12400, 28300, 22100, 35600, 41200, 38800, 52100];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const maxViews = Math.max(...weeklyViews);

  const audienceBreakdown = [
    { label: "18–24", pct: 42 },
    { label: "25–34", pct: 35 },
    { label: "35–44", pct: 15 },
    { label: "45+", pct: 8 },
  ];

  const contentPerformance = [
    { type: "Reels", avgViews: 45000, engagement: "5.2%", count: 24 },
    { type: "Stories", avgViews: 18000, engagement: "8.1%", count: 48 },
    { type: "Posts", avgViews: 12000, engagement: "3.4%", count: 16 },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-6">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <BarChart2 className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Analytics</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest">Creator Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Performance metrics for {creator.name}</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Views", value: fmt(creator.avgViews * 30), icon: <Eye className="w-4 h-4" />, change: "+18%", up: true, bg: "bg-blue-50 dark:bg-blue-500/10", color: "text-blue-600" },
            { label: "Followers", value: fmt(creator.followers), icon: <Users className="w-4 h-4" />, change: "+3.2%", up: true, bg: "bg-violet-50 dark:bg-violet-500/10", color: "text-violet-600" },
            { label: "Engagement", value: `${creator.engagementRate}%`, icon: <Heart className="w-4 h-4" />, change: "+0.5%", up: true, bg: "bg-pink-50 dark:bg-pink-500/10", color: "text-pink-600" },
            { label: "Collabs", value: creator.totalCollabs.toString(), icon: <Target className="w-4 h-4" />, change: "+2", up: true, bg: "bg-emerald-50 dark:bg-emerald-500/10", color: "text-emerald-600" },
          ].map(({ label, value, icon, change, up, bg, color }) => (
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

        {/* Views Chart */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Weekly Views</h3>
            </div>
            <span className="text-xs text-muted-foreground">Last 7 days</span>
          </div>
          <div className="flex items-end gap-3 h-36">
            {days.map((day, i) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                <p className="text-[9px] font-bold text-muted-foreground">{fmt(weeklyViews[i])}</p>
                <div
                  className={cn("w-full rounded-xl transition-all", i === days.length - 1 ? "grad-primary" : "bg-primary/15")}
                  style={{ height: `${(weeklyViews[i] / maxViews) * 100}%`, minHeight: 8 }}
                />
                <span className="text-[10px] text-muted-foreground font-semibold">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Audience Age */}
          <div className="bg-card border border-border rounded-2xl sh-card p-5">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Audience Age
            </h3>
            <div className="space-y-3">
              {audienceBreakdown.map(({ label, pct }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold">{label}</span>
                    <span className="text-xs font-bold">{pct}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full grad-primary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Performance */}
          <div className="bg-card border border-border rounded-2xl sh-card p-5">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Content Performance
            </h3>
            <div className="space-y-3">
              {contentPerformance.map(({ type, avgViews, engagement, count }) => (
                <div key={type} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                  <span className="text-lg">{type === "Reels" ? "🎬" : type === "Stories" ? "📸" : "🖼️"}</span>
                  <div className="flex-1">
                    <p className="text-xs font-bold">{type}</p>
                    <p className="text-[10px] text-muted-foreground">{count} posts · {fmt(avgViews)} avg views</p>
                  </div>
                  <span className="text-xs font-bold text-primary">{engagement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Platform split */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <h3 className="font-bold text-sm mb-3">Platform Distribution</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Instagram className="w-4 h-4 text-pink-500" />
                <span className="text-xs font-bold">Instagram</span>
                <span className="text-xs text-muted-foreground ml-auto">72%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full" style={{ width: "72%" }} />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Youtube className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold">YouTube</span>
                <span className="text-xs text-muted-foreground ml-auto">28%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full" style={{ width: "28%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
