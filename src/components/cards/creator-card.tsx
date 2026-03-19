"use client";

import { CheckCircle2, MapPin, Heart, MessageCircle, Star, Bookmark, BookmarkCheck, Instagram, Youtube, AlertCircle } from "lucide-react";
import type { Creator } from "@/types";
import { fmt, cn, BADGE_META, TIER_META } from "@/lib/utils";
import { useStore } from "@/store";

interface Props {
  creator: Creator;
  highlight?: boolean; // "Recommended For You" variant
  className?: string;
}

export function CreatorCard({ creator, highlight, className }: Props) {
  const { shortlist, addShortlist, removeShortlist, openChat, unlockedCreators } = useStore();
  const isShortlisted = shortlist.includes(creator.id);
  const isUnlocked = unlockedCreators.includes(creator.id);
  const topBadge = creator.badges[0];

  return (
    <div
      className={cn(
        "bg-card rounded-2xl overflow-hidden sh-card hover:sh-hover hover:-translate-y-0.5 transition-all duration-200 flex flex-col",
        highlight && "ring-2 ring-primary/20",
        className
      )}
    >
      {/* Colored header */}
      <div
        className="relative h-[88px] flex items-end px-4 pb-0"
        style={{ backgroundColor: creator.headerColor }}
      >
        {/* Top-right badge */}
        <div className="absolute top-3 right-3">
          {topBadge && (
            <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1", BADGE_META[topBadge].tw)}>
              {creator.badges[0] === "fast_responder" && "⚡"}
              {creator.badges[0] === "top_engagement" && "🔥"}
              {creator.badges[0] === "verified" && "✓"}
              {creator.badges[0] === "rising_star" && "⭐"}
              {creator.badges[0] === "premium" && "💎"}
              {BADGE_META[topBadge].label}
            </span>
          )}
        </div>

        {/* Platform icons top-left */}
        <div className="absolute top-3 left-4 flex gap-1.5">
          {creator.platforms.includes("instagram") && (
            <div className="w-5 h-5 bg-white/25 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Instagram className="w-3 h-3 text-white" />
            </div>
          )}
          {creator.platforms.includes("youtube") && (
            <div className="w-5 h-5 bg-white/25 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Youtube className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        {/* Initials avatar — overlaps header/body */}
        <div
          className="w-14 h-14 rounded-2xl border-[3px] border-card flex items-center justify-center relative z-10 mb-[-28px]"
          style={{ backgroundColor: creator.headerColor + "cc" }}
        >
          <span className="text-white font-black text-lg tracking-tightest">{creator.initials}</span>
        </div>
      </div>

      {/* Body */}
      <div className="pt-8 px-4 pb-4 flex flex-col gap-3 flex-1">
        {/* Name row */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-bold text-[15px] tracking-tight-2 leading-tight">{creator.name}</h3>
              {creator.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />}
              {/* Best For chip */}
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-0.5"
                style={{ backgroundColor: creator.headerColor + "22", color: creator.headerColor }}
              >
                ▶ {creator.bestFor}
              </span>
            </div>
            {/* Blurred handle */}
            <p className={cn("text-[11px] text-muted-foreground mt-0.5", !isUnlocked && "handle-blur select-none")}>
              {isUnlocked ? creator.handle : creator.handle.replace(/[a-z0-9_]/gi, "•")}
            </p>
          </div>
          {/* Rating */}
          <div className="flex items-center gap-1 text-amber-500 shrink-0">
            <Star className="w-3 h-3 fill-amber-400" />
            <span className="text-xs font-bold">{creator.rating}</span>
          </div>
        </div>

        {/* Tier + Location */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", TIER_META[creator.tier].tw)}>
            {TIER_META[creator.tier].label}
          </span>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span className="text-[11px]">{creator.city}, {creator.state}</span>
          </div>
          {creator.isOnline && (
            <span className="ml-auto flex items-center gap-1 text-[10px] text-success font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
              Online
            </span>
          )}
        </div>

        {/* Bio */}
        <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">{creator.bio}</p>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-1.5 bg-muted/60 rounded-xl p-2.5">
          {[
            { label: "Followers",    value: fmt(creator.followers) },
            { label: "Engagement",   value: `${creator.engagementRate}%` },
            { label: "Avg. Views",   value: fmt(creator.avgViews) },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-sm font-black tracking-tight-2">{value}</p>
              <p className="text-[9px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Price + Handle row */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Budget / Month Reach</p>
            <div className="flex items-center gap-1 mt-0.5">
              {/* Blurred price line */}
              <div className="h-2 w-24 bg-muted rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-card/60 to-transparent animate-pulse" />
              </div>
            </div>
            <p className="text-sm font-black tracking-tight-2 mt-0.5">
              ₹{(creator.priceMin / 1000).toFixed(0)}k – {(creator.priceMax / 1000).toFixed(0)}k
              <span className="text-[10px] font-normal text-muted-foreground">/reel</span>
            </p>
          </div>
          <div className="text-right text-[10px] text-muted-foreground">
            {creator.slotsLeft === 0
              ? <span className="text-destructive font-semibold">Fully booked</span>
              : <span>{creator.slotsLeft} slot{creator.slotsLeft !== 1 ? "s" : ""} left this week</span>
            }
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <button
            onClick={() => isShortlisted ? removeShortlist(creator.id) : addShortlist(creator.id)}
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-all",
              isShortlisted
                ? "border-primary bg-primary/8 text-primary"
                : "border-border hover:border-primary/40 hover:bg-muted/60 text-muted-foreground"
            )}
          >
            {isShortlisted
              ? <><BookmarkCheck className="w-3.5 h-3.5" />Shortlisted</>
              : <><Bookmark className="w-3.5 h-3.5" />Shortlist</>
            }
          </button>
          <button
            onClick={() => openChat(creator.id)}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2 rounded-lg grad-primary text-white hover:opacity-90 active:scale-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Message
          </button>
        </div>

        {/* Unlock hint */}
        {!isUnlocked && (
          <p className="text-[10px] text-muted-foreground flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Handle revealed after deal confirmation
          </p>
        )}
      </div>
    </div>
  );
}
