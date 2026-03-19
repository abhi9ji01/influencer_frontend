"use client";

import {
  X, CheckCircle2, MapPin, Star, Instagram, Youtube,
  MessageCircle, Bookmark, BookmarkCheck, TrendingUp,
  Eye, Zap, Award, ExternalLink,
} from "lucide-react";
import type { Creator } from "@/types";
import { fmt, cn, BADGE_META, TIER_META } from "@/lib/utils";
import { useStore } from "@/store";

interface Props {
  creator: Creator;
  onClose: () => void;
}

export function CreatorDetailModal({ creator, onClose }: Props) {
  const { shortlist, addShortlist, removeShortlist, openChat, unlockedCreators } = useStore();
  const isShortlisted = shortlist.includes(creator.id);
  const isUnlocked = unlockedCreators.includes(creator.id);

  // Mock portfolio for the creator
  const portfolio = [
    { title: "Cafe Review", views: 45200, type: "reel" },
    { title: "Morning Routine", views: 28400, type: "story" },
    { title: "Product Collab", views: 62100, type: "reel" },
    { title: "Weekend Vlog", views: 31800, type: "post" },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl sh-float w-full max-w-2xl max-h-[85vh] overflow-hidden anim-scale">
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto max-h-[85vh] scrollbar-hide">
          {/* Banner */}
          <div className="h-32 relative" style={{ backgroundColor: creator.headerColor }}>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
            <div className="absolute top-4 left-4 flex gap-2">
              {creator.platforms.includes("instagram") && (
                <div className="w-7 h-7 bg-white/25 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Instagram className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              {creator.platforms.includes("youtube") && (
                <div className="w-7 h-7 bg-white/25 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Youtube className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </div>
          </div>

          {/* Profile */}
          <div className="px-6 pb-6 -mt-10">
            <div className="w-20 h-20 rounded-2xl border-4 border-card flex items-center justify-center text-2xl font-black text-white relative z-10"
              style={{ backgroundColor: creator.headerColor + "cc" }}>
              {creator.initials}
            </div>

            <div className="flex items-start justify-between gap-4 mt-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-black tracking-tightest">{creator.name}</h2>
                  {creator.isVerified && <CheckCircle2 className="w-4 h-4 text-primary" />}
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", TIER_META[creator.tier].tw)}>
                    {TIER_META[creator.tier].label}
                  </span>
                </div>
                <p className={cn("text-sm mt-0.5", isUnlocked ? "text-primary font-semibold" : "text-muted-foreground handle-blur select-none")}>
                  {isUnlocked ? creator.handle : creator.handle.replace(/[a-z0-9_]/gi, "•")}
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{creator.city}, {creator.state}</span>
                  {creator.isOnline && (
                    <span className="ml-2 flex items-center gap-1 text-[10px] text-success font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" />Online
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1 text-amber-500 shrink-0">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-lg font-black">{creator.rating}</span>
                <span className="text-[10px] text-muted-foreground">({creator.totalCollabs} collabs)</span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{creator.bio}</p>

            {/* Badges */}
            <div className="flex gap-2 flex-wrap mt-3">
              {creator.badges.map((badge) => (
                <span key={badge} className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1", BADGE_META[badge].tw)}>
                  {badge === "fast_responder" && "⚡"}
                  {badge === "top_engagement" && "🔥"}
                  {badge === "verified" && "✓"}
                  {badge === "rising_star" && "⭐"}
                  {badge === "premium" && "💎"}
                  {badge === "consistent" && "🎯"}
                  {BADGE_META[badge].label}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3 mt-5">
              {[
                { label: "Followers", value: fmt(creator.followers), icon: <Eye className="w-3.5 h-3.5" /> },
                { label: "Avg. Views", value: fmt(creator.avgViews), icon: <TrendingUp className="w-3.5 h-3.5" /> },
                { label: "Engagement", value: `${creator.engagementRate}%`, icon: <Zap className="w-3.5 h-3.5" /> },
                { label: "Response", value: `${creator.responseRate}%`, icon: <Award className="w-3.5 h-3.5" /> },
              ].map(({ label, value, icon }) => (
                <div key={label} className="bg-muted/50 rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center text-muted-foreground mb-1">{icon}</div>
                  <p className="text-sm font-black tracking-tight-2">{value}</p>
                  <p className="text-[9px] text-muted-foreground mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="mt-4 p-4 border border-border rounded-xl bg-muted/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Price Range / Reel</p>
                  <p className="text-lg font-black tracking-tightest mt-0.5">
                    ₹{(creator.priceMin / 1000).toFixed(0)}k – {(creator.priceMax / 1000).toFixed(0)}k
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-semibold">Availability</p>
                  <p className={cn("text-sm font-bold mt-0.5", creator.slotsLeft === 0 ? "text-destructive" : "text-success")}>
                    {creator.slotsLeft === 0 ? "Fully Booked" : `${creator.slotsLeft} slots left`}
                  </p>
                </div>
              </div>
            </div>

            {/* Portfolio */}
            <div className="mt-5">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
                Portfolio Highlights
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {portfolio.map((item, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-border aspect-square">
                    <div className="h-full flex items-center justify-center text-2xl"
                      style={{ backgroundColor: creator.headerColor + "22" }}>
                      {item.type === "reel" ? "🎬" : item.type === "story" ? "📸" : "🖼️"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => isShortlisted ? removeShortlist(creator.id) : addShortlist(creator.id)}
                className={cn(
                  "flex items-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-xl border transition-all",
                  isShortlisted
                    ? "border-primary bg-primary/8 text-primary"
                    : "border-border hover:border-primary/40 hover:bg-muted/60 text-muted-foreground"
                )}
              >
                {isShortlisted ? <><BookmarkCheck className="w-4 h-4" />Shortlisted</> : <><Bookmark className="w-4 h-4" />Shortlist</>}
              </button>
              <button
                onClick={() => { openChat(creator.id); onClose(); }}
                className="flex-1 flex items-center justify-center gap-1.5 text-sm font-bold py-2.5 rounded-xl grad-primary text-white hover:opacity-90 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Message Creator
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
