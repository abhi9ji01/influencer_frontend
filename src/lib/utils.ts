import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CampaignGoal, CreatorTier, CreatorBadge } from "@/types";

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

export function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}

export function fmtCurrency(n: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export function timeAgo(d: Date): string {
  const s = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export const GOAL_META: Record<CampaignGoal, { label: string; icon: string; desc: string }> = {
  awareness:    { label: "Awareness",         icon: "📢", desc: "Reach new local audiences" },
  sales:        { label: "Increased Sales",   icon: "🛍️",  desc: "Convert followers to buyers" },
  footfall:     { label: "Footfall to Store", icon: "📍", desc: "Drive physical visits" },
  app_installs: { label: "App Installs",      icon: "📲", desc: "Downloads & activations" },
};

export const TIER_META: Record<CreatorTier, { label: string; tw: string }> = {
  nano:  { label: "Nano",    tw: "bg-emerald-100 text-emerald-700" },
  micro: { label: "Micro",   tw: "bg-sky-100 text-sky-700" },
  mid:   { label: "Mid-tier",tw: "bg-violet-100 text-violet-700" },
  macro: { label: "Macro",   tw: "bg-rose-100 text-rose-700" },
};

export const BADGE_META: Record<CreatorBadge, { label: string; tw: string }> = {
  fast_responder: { label: "Fast Response",    tw: "bg-green-100 text-green-700" },
  top_engagement: { label: "High Engagement",  tw: "bg-orange-100 text-orange-700" },
  verified:       { label: "Verified",         tw: "bg-blue-100 text-blue-700" },
  rising_star:    { label: "Rising Star",      tw: "bg-amber-100 text-amber-700" },
  premium:        { label: "Premium",          tw: "bg-purple-100 text-purple-700" },
  consistent:     { label: "Consistent",       tw: "bg-teal-100 text-teal-700" },
};

export const NICHES = [
  "Food & Dining","Travel","Fitness & Wellness","Lifestyle",
  "Music & Arts","Fashion","Tech & Gaming","Dance","Comedy","Photography",
];
export const CITIES = ["Dehradun","Delhi","Mumbai","Bangalore","Jaipur","Chandigarh","Haridwar"];
export const AGE_GROUPS = ["18–24","25–34","35–44","All ages"];
export const BUDGET_PRESETS = [5000, 10000, 15000, 25000, 50000];
