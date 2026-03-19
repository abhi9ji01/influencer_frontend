import type { Creator, CampaignDraft } from "@/types";

export const CREATORS: Creator[] = [
  {
    id: "c1", name: "Ananya Sharma", handle: "@ananya.eats", initials: "AS",
    headerColor: "#06B6D4", // cyan
    niche: "Food & Dining", tier: "micro", city: "Dehradun", state: "Uttarakhand",
    followers: 52500, avgViews: 32400, engagementRate: 4.3, responseRate: 96,
    priceMin: 3000, priceMax: 6000, rating: 4.8, totalCollabs: 34,
    isVerified: true, isOnline: true,
    badges: ["fast_responder", "top_engagement", "verified"],
    bestFor: "Best Cafe Promotions", fit: "high",
    bio: "Exploring Dehradun's best cafes and hidden food gems. Authentic reviews.",
    platforms: ["instagram", "reels"], slotsLeft: 3,
  },
  {
    id: "c2", name: "Rohan Kapoor", handle: "@rohan.travels", initials: "RK",
    headerColor: "#F59E0B", // amber
    niche: "Travel", tier: "mid", city: "Dehradun", state: "Uttarakhand",
    followers: 86200, avgViews: 52100, engagementRate: 3.7, responseRate: 88,
    priceMin: 7000, priceMax: 12000, rating: 4.9, totalCollabs: 72,
    isVerified: true, isOnline: false,
    badges: ["verified", "premium", "consistent"],
    bestFor: "High Conversion Creator", fit: "high",
    bio: "Himalayan adventures & offbeat Uttarakhand trails. 90k+ engaged travellers.",
    platforms: ["instagram", "youtube", "reels"], slotsLeft: 1,
  },
  {
    id: "c3", name: "Priya Negi", handle: "@priya.dances", initials: "PN",
    headerColor: "#10B981", // emerald
    niche: "Dance", tier: "mid", city: "Dehradun", state: "Uttarakhand",
    followers: 86300, avgViews: 32400, engagementRate: 3.7, responseRate: 74,
    priceMin: 4000, priceMax: 9000, rating: 4.7, totalCollabs: 48,
    isVerified: true, isOnline: true,
    badges: ["top_engagement", "rising_star"],
    bestFor: "Best for Food Reviews", fit: "medium",
    bio: "Bharatanatyam meets contemporary. Reels consistently hit 100k+ views.",
    platforms: ["instagram", "reels"], slotsLeft: 5,
  },
  {
    id: "c4", name: "Vikram Singh", handle: "@vikram.fit", initials: "VS",
    headerColor: "#8B5CF6", // violet
    niche: "Fitness & Wellness", tier: "micro", city: "Dehradun", state: "Uttarakhand",
    followers: 92600, avgViews: 37400, engagementRate: 56.7, responseRate: 92,
    priceMin: 7000, priceMax: 13000, rating: 4.6, totalCollabs: 21,
    isVerified: true, isOnline: true,
    badges: ["fast_responder", "consistent"],
    bestFor: "Best for Adventure Brands", fit: "medium",
    bio: "Gym owner & certified trainer. Fitness tips for real mountain people.",
    platforms: ["instagram", "reels"], slotsLeft: 0,
  },
  {
    id: "c5", name: "Meera Joshi", handle: "@meeralifestyle", initials: "MJ",
    headerColor: "#EC4899", // pink
    niche: "Lifestyle", tier: "micro", city: "Dehradun", state: "Uttarakhand",
    followers: 62100, avgViews: 41800, engagementRate: 7.2, responseRate: 90,
    priceMin: 4500, priceMax: 8000, rating: 4.8, totalCollabs: 55,
    isVerified: true, isOnline: false,
    badges: ["verified", "consistent", "top_engagement"],
    bestFor: "Best for Food Reviews", fit: "high",
    bio: "Slow living, mindful choices. Partnering with quality-conscious brands.",
    platforms: ["instagram", "reels", "youtube"], slotsLeft: 2,
  },
  {
    id: "c6", name: "Arjun Rawat", handle: "@arjunmusic", initials: "AR",
    headerColor: "#6366F1", // indigo
    niche: "Music & Arts", tier: "nano", city: "Dehradun", state: "Uttarakhand",
    followers: 29400, avgViews: 18900, engagementRate: 8.3, responseRate: 85,
    priceMin: 2000, priceMax: 5000, rating: 4.5, totalCollabs: 18,
    isVerified: false, isOnline: true,
    badges: ["rising_star", "fast_responder"],
    bestFor: "Budget Friendly", fit: "medium",
    bio: "Singer-songwriter from Doon. Acoustic covers + originals. Very engaged community.",
    platforms: ["instagram", "youtube"], slotsLeft: 8,
  },
  {
    id: "c7", name: "Sneha Rawat", handle: "@snehaeats", initials: "SR",
    headerColor: "#F43F5E", // rose
    niche: "Food & Dining", tier: "nano", city: "Dehradun", state: "Uttarakhand",
    followers: 18400, avgViews: 14200, engagementRate: 9.8, responseRate: 98,
    priceMin: 1500, priceMax: 3500, rating: 4.7, totalCollabs: 12,
    isVerified: false, isOnline: true,
    badges: ["fast_responder", "rising_star"],
    bestFor: "Budget Friendly", fit: "high",
    bio: "Hyper-local Dehradun food reviews. Tight-knit community of 18k foodies.",
    platforms: ["instagram", "reels"], slotsLeft: 6,
  },
  {
    id: "c8", name: "Dev Chauhan", handle: "@devexplores", initials: "DC",
    headerColor: "#14B8A6", // teal
    niche: "Travel", tier: "nano", city: "Dehradun", state: "Uttarakhand",
    followers: 22100, avgViews: 16800, engagementRate: 7.6, responseRate: 91,
    priceMin: 2000, priceMax: 4500, rating: 4.6, totalCollabs: 9,
    isVerified: false, isOnline: false,
    badges: ["consistent"],
    bestFor: "Budget Friendly", fit: "medium",
    bio: "Local tourism & homestays. Weekend trek guides with loyal followers.",
    platforms: ["instagram", "youtube"], slotsLeft: 4,
  },
];

export interface AIRec {
  strategy: string;
  mix: string;
  creatorIds: string[];
  reach: number;
  impressions: string;
  avgCost: string;
}

export function getAIRec(draft: CampaignDraft): AIRec {
  const budget = draft.budget || 0;
  const niche = draft.niche?.toLowerCase() || "";

  const byNiche = CREATORS.filter(
    (c) => !niche || c.niche.toLowerCase().includes(niche) || niche.includes(c.niche.toLowerCase().split(" ")[0])
  );
  const pool = byNiche.length >= 3 ? byNiche : CREATORS;

  let ids: string[] = [];
  let strategy = "";
  let mix = "";

  if (budget <= 6000) {
    ids = pool.filter((c) => c.tier === "nano").slice(0, 3).map((c) => c.id);
    strategy = "3 nano creators — max engagement per rupee";
    mix = "Best fit: Nano creators with hyper-local reach";
  } else if (budget <= 15000) {
    const micros = pool.filter((c) => c.tier === "micro").slice(0, 3);
    const nanos  = pool.filter((c) => c.tier === "nano").slice(0, 1);
    ids = [...micros, ...nanos].map((c) => c.id);
    strategy = "3 Micro + 1 Nano creator for optimal city reach";
    mix = "Best ROI: 3 micro + 1 nano creator";
  } else {
    const mids   = pool.filter((c) => c.tier === "mid").slice(0, 2);
    const micros = pool.filter((c) => c.tier === "micro").slice(0, 2);
    ids = [...mids, ...micros].map((c) => c.id);
    strategy = "2 Mid-tier + 2 Micro creators — broad & targeted";
    mix = "Best ROI: 2 mid-tier + 2 micro creators";
  }

  if (ids.length < 2) {
    ids = CREATORS.slice(0, 4).map((c) => c.id);
  }

  const sel = ids.map((id) => CREATORS.find((c) => c.id === id)!).filter(Boolean);
  const reach = sel.reduce((s, c) => s + c.followers, 0);

  return {
    strategy,
    mix,
    creatorIds: ids,
    reach,
    impressions: `${Math.round(reach * 0.045 / 1000)}k+`,
    avgCost: `₹${Math.round(budget / Math.max(ids.length, 1) / 100) * 100}`,
  };
}
