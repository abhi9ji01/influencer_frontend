"use client";

import { useState } from "react";
import {
  User, CheckCircle2, MapPin, Star, Instagram, Youtube,
  Edit3, Save, X, Zap, Award,
} from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { fmt, cn, BADGE_META, TIER_META } from "@/lib/utils";

export function ProfileScreen() {
  const { activeCreatorId } = useStore();
  const creator = CREATORS.find((c) => c.id === activeCreatorId)!;

  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(creator.bio);
  const [priceMin, setPriceMin] = useState(creator.priceMin.toString());
  const [priceMax, setPriceMax] = useState(creator.priceMax.toString());
  const [isAvailable, setIsAvailable] = useState(creator.isOnline);

  // Mock portfolio
  const portfolio = [
    { id: "p1", title: "Cafe Review – Blue Tokai", type: "reel", views: 45200, engagement: 6.2, color: "#06B6D4" },
    { id: "p2", title: "Morning Routine", type: "story", views: 28400, engagement: 8.1, color: "#F59E0B" },
    { id: "p3", title: "Product Unboxing", type: "reel", views: 62100, engagement: 5.5, color: "#10B981" },
    { id: "p4", title: "Weekend Vlog", type: "post", views: 31800, engagement: 7.3, color: "#8B5CF6" },
    { id: "p5", title: "Brand Collab Reel", type: "reel", views: 54300, engagement: 4.8, color: "#EC4899" },
    { id: "p6", title: "City Guide Dehradun", type: "reel", views: 88200, engagement: 9.1, color: "#6366F1" },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-6">

        {/* Profile Header Card */}
        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden anim-fade">
          {/* Colored banner */}
          <div className="h-24 relative" style={{ backgroundColor: creator.headerColor }}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
            {/* Platform icons */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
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

          {/* Profile info */}
          <div className="px-6 pb-6 -mt-10 relative">
            <div
              className="w-20 h-20 rounded-2xl border-4 border-card flex items-center justify-center text-2xl font-black text-white mb-3"
              style={{ backgroundColor: creator.headerColor + "cc" }}
            >
              {creator.initials}
            </div>

            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-black tracking-tightest">{creator.name}</h1>
                  {creator.isVerified && <CheckCircle2 className="w-4 h-4 text-primary" />}
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", TIER_META[creator.tier].tw)}>
                    {TIER_META[creator.tier].label}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{creator.handle}</p>
                <div className="flex items-center gap-1.5 mt-1 text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{creator.city}, {creator.state}</span>
                </div>
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all",
                  editing
                    ? "bg-destructive/10 text-destructive border border-destructive/30"
                    : "border border-border hover:bg-muted"
                )}
              >
                {editing ? <><X className="w-3.5 h-3.5" />Cancel</> : <><Edit3 className="w-3.5 h-3.5" />Edit Profile</>}
              </button>
            </div>

            {/* Bio */}
            <div className="mt-4">
              {editing ? (
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none resize-none"
                />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
              )}
            </div>

            {/* Availability toggle */}
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => setIsAvailable(!isAvailable)}
                className={cn(
                  "flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all",
                  isAvailable
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                    : "bg-muted text-muted-foreground border border-border"
                )}
              >
                <span className={cn("w-2 h-2 rounded-full", isAvailable ? "bg-emerald-500" : "bg-muted-foreground")} />
                {isAvailable ? "Available for Work" : "Not Available"}
              </button>
              <span className="text-[11px] text-muted-foreground">
                {creator.slotsLeft} slot{creator.slotsLeft !== 1 ? "s" : ""} open this week
              </span>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-sm">Badges & Achievements</h3>
          </div>
          <div className="flex gap-2 flex-wrap">
            {creator.badges.map((badge) => (
              <span key={badge} className={cn("text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5", BADGE_META[badge].tw)}>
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
        </div>

        {/* Stats */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-sm">Performance Stats</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Followers",    value: fmt(creator.followers) },
              { label: "Avg. Views",   value: fmt(creator.avgViews) },
              { label: "Engagement",   value: `${creator.engagementRate}%` },
              { label: "Response Rate", value: `${creator.responseRate}%` },
              { label: "Rating",       value: `⭐ ${creator.rating}` },
              { label: "Total Collabs", value: creator.totalCollabs.toString() },
              { label: "Niche",        value: creator.niche },
              { label: "Best For",     value: creator.bestFor },
            ].map(({ label, value }) => (
              <div key={label} className="bg-muted/50 rounded-xl p-3 text-center">
                <p className="text-sm font-black tracking-tight-2">{value}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rate Card */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Rate Card</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-muted-foreground font-semibold mb-1">Minimum Rate / Reel</p>
              {editing ? (
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">₹</span>
                  <input
                    type="number"
                    value={priceMin}
                    onChange={(e) => setPriceMin(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold bg-muted rounded-xl border border-border focus:border-primary outline-none"
                  />
                </div>
              ) : (
                <p className="text-lg font-black tracking-tightest">₹{(parseInt(priceMin) / 1000).toFixed(0)}k</p>
              )}
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-semibold mb-1">Maximum Rate / Reel</p>
              {editing ? (
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">₹</span>
                  <input
                    type="number"
                    value={priceMax}
                    onChange={(e) => setPriceMax(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold bg-muted rounded-xl border border-border focus:border-primary outline-none"
                  />
                </div>
              ) : (
                <p className="text-lg font-black tracking-tightest">₹{(parseInt(priceMax) / 1000).toFixed(0)}k</p>
              )}
            </div>
          </div>
          {editing && (
            <button
              onClick={() => setEditing(false)}
              className="flex items-center gap-1.5 grad-primary text-white text-xs font-bold px-4 py-2 rounded-xl mt-3 hover:opacity-90 transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </button>
          )}
        </div>

        {/* Portfolio Grid */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Portfolio</h3>
              <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{portfolio.length} pieces</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {portfolio.map((item) => (
              <div key={item.id} className="rounded-xl overflow-hidden border border-border hover:sh-hover hover:-translate-y-0.5 transition-all">
                <div className="h-28 flex items-center justify-center text-white" style={{ backgroundColor: item.color }}>
                  <span className="text-3xl">
                    {item.type === "reel" ? "🎬" : item.type === "story" ? "📸" : "🖼️"}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-bold truncate">{item.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] text-muted-foreground">{fmt(item.views)} views</span>
                    <span className="text-[10px] text-muted-foreground">{item.engagement}% eng.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
