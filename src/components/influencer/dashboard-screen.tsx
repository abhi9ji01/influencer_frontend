"use client";

import {
  TrendingUp, Inbox, Clock, Star, Upload, Wallet,
  ArrowRight, BarChart2, Zap, CheckCircle2,
} from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { fmtCurrency, fmt, cn, GOAL_META } from "@/lib/utils";

export function DashboardScreen() {
  const {
    activeCreatorId, incomingRequests, getCreatorDeliverables,
    getCreatorEarnings, setInfScreen, payments, deliverables, conversations,
    creatorProfile,
  } = useStore();
  const creator = CREATORS.find((c) => c.id === activeCreatorId)!;
  const displayName = creatorProfile?.fullName || creator.name;

  const myRequests = incomingRequests.filter((r) => r.convId.includes(activeCreatorId));
  const pendingReqs = myRequests.filter((r) => r.status === "pending");
  const myDels = deliverables.filter((d) => d.creatorId === activeCreatorId);
  const activeDels = myDels.filter((d) => d.status !== "completed");
  const totalEarnings = payments
    .filter((p) => p.creatorId === activeCreatorId)
    .reduce((sum, p) => sum + p.amount, 0);
  const activeCampaigns = new Set(myDels.map((d) => d.campaignId)).size;
  const myConvs = conversations.filter((cv) => cv.creatorId === activeCreatorId);

  // Simulated monthly earnings for bar chart
  const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  const monthEarnings = [3200, 5400, 4100, 7800, 6200, totalEarnings || 4500];
  const maxE = Math.max(...monthEarnings, 1);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto px-5 py-6 space-y-6">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl grad-primary p-6 text-white anim-fade">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-12 translate-x-12" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-2xl border-2 border-white/30 flex items-center justify-center text-lg font-black"
                style={{ backgroundColor: creator.headerColor + "cc" }}
              >
                {creator.initials}
              </div>
              <div>
              <h1 className="text-xl font-black tracking-tightest">Welcome back, {displayName.split(" ")[0]}! 👋</h1>
                <p className="text-sm opacity-80">
                  {creatorProfile
                    ? `${creatorProfile.niche} · ${creatorProfile.city} · ${creatorProfile.platforms.join(", ")}`
                    : "Here's what's happening with your campaigns"}
                </p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap mt-2">
              {creator.badges.slice(0, 3).map((b) => (
                <span key={b} className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {b === "fast_responder" && "⚡ Fast Responder"}
                  {b === "top_engagement" && "🔥 High Engagement"}
                  {b === "verified" && "✓ Verified"}
                  {b === "rising_star" && "⭐ Rising Star"}
                  {b === "premium" && "💎 Premium"}
                  {b === "consistent" && "🎯 Consistent"}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Earnings",    val: fmtCurrency(totalEarnings || 24500), icon: <Wallet className="w-4 h-4" />, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Active Campaigns",  val: activeCampaigns.toString(),          icon: <BarChart2 className="w-4 h-4" />, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Pending Requests",  val: pendingReqs.length.toString(),       icon: <Inbox className="w-4 h-4" />, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "Avg. Rating",       val: `⭐ ${creator.rating}`,              icon: <Star className="w-4 h-4" />, color: "text-violet-600", bg: "bg-violet-50" },
          ].map(({ label, val, icon, color, bg }) => (
            <div key={label} className="bg-card border border-border rounded-2xl sh-card p-4 anim-up">
              <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center mb-2", bg, color)}>{icon}</div>
              <p className="text-xl font-black tracking-tightest">{val}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Incoming Requests Preview */}
          <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-primary" />
                <h3 className="font-bold text-sm">Incoming Requests</h3>
                {pendingReqs.length > 0 && (
                  <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">{pendingReqs.length} new</span>
                )}
              </div>
              <button onClick={() => setInfScreen("inf_requests")} className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-3 space-y-2">
              {pendingReqs.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">No pending requests right now</p>
              ) : (
                pendingReqs.slice(0, 3).map((req) => (
                  <div key={req.convId} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors">
                    <div className="w-8 h-8 rounded-lg grad-primary flex items-center justify-center text-white text-[10px] font-black shrink-0">B</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold truncate">{req.businessName}</p>
                      <p className="text-[10px] text-muted-foreground">{GOAL_META[req.campaignGoal].icon} {GOAL_META[req.campaignGoal].label} · {fmtCurrency(req.budget)}</p>
                    </div>
                    <span className="text-[9px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Pending</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Deliverables */}
          <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Upload className="w-4 h-4 text-primary" />
                <h3 className="font-bold text-sm">Active Deliverables</h3>
              </div>
              <button onClick={() => setInfScreen("inf_upload")} className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-3 space-y-2">
              {activeDels.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">No active deliverables</p>
              ) : (
                activeDels.slice(0, 3).map((del) => {
                  const deadline = new Date(del.deadline);
                  const isOverdue = deadline < new Date() && del.status === "pending";
                  return (
                    <div key={del.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                      <span className="text-lg">{del.type === "reel" ? "🎬" : del.type === "story" ? "📸" : "🖼️"}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold capitalize">{del.type}</p>
                        <div className={cn("text-[10px] flex items-center gap-1", isOverdue ? "text-destructive" : "text-muted-foreground")}>
                          <Clock className="w-3 h-3" />
                          Due {deadline.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          {isOverdue && " (overdue)"}
                        </div>
                      </div>
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full",
                        del.status === "pending" ? "bg-muted text-muted-foreground" :
                        del.status === "uploaded" ? "bg-blue-100 text-blue-700" :
                        del.status === "revision" ? "bg-orange-100 text-orange-700" :
                        "bg-emerald-100 text-emerald-700"
                      )}>{del.status}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Earnings Mini Chart */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Earnings Overview</h3>
            </div>
            <button onClick={() => setInfScreen("inf_earnings")} className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1">
              Full Report <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-end gap-3 h-32">
            {months.map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={cn("w-full rounded-xl transition-all", i === months.length - 1 ? "grad-primary" : "bg-primary/15")}
                  style={{ height: `${(monthEarnings[i] / maxE) * 100}%`, minHeight: 8 }}
                />
                <span className="text-[10px] text-muted-foreground font-semibold">{month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Upload Content", icon: <Upload className="w-5 h-5" />, screen: "inf_upload" as const, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "View Requests",  icon: <Inbox className="w-5 h-5" />,  screen: "inf_requests" as const, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "Edit Profile",   icon: <Zap className="w-5 h-5" />,    screen: "inf_profile" as const, color: "text-violet-600", bg: "bg-violet-50" },
          ].map(({ label, icon, screen, color, bg }) => (
            <button
              key={label}
              onClick={() => setInfScreen(screen)}
              className="bg-card border border-border rounded-2xl sh-card p-5 flex flex-col items-center gap-2 hover:sh-hover hover:-translate-y-0.5 transition-all"
            >
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", bg, color)}>{icon}</div>
              <span className="text-xs font-bold">{label}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
