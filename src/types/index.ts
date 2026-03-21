export type CampaignGoal = "awareness" | "sales" | "footfall" | "app_installs";
export type CreatorNiche =
  | "Food & Dining" | "Travel" | "Fitness & Wellness" | "Lifestyle"
  | "Music & Arts" | "Fashion" | "Tech & Gaming" | "Dance" | "Comedy" | "Photography";
export type CreatorTier = "nano" | "micro" | "mid" | "macro";
export type CreatorBadge = "fast_responder" | "top_engagement" | "verified" | "rising_star" | "premium" | "consistent";
export type DeliverableType = "reel" | "story" | "post";
export type PaymentMode = "full" | "escrow";
export type DeliverableStatus = "pending" | "uploaded" | "approved" | "revision" | "completed";
export type CampaignStatus = "draft" | "requesting" | "negotiating" | "payment_pending" | "active" | "completed";

export interface Creator {
  id: string;
  name: string;
  handle: string;           // blurred until paid
  initials: string;
  headerColor: string;      // CSS color for card header
  niche: CreatorNiche;
  tier: CreatorTier;
  city: string;
  state: string;
  followers: number;
  avgViews: number;
  engagementRate: number;
  responseRate: number;
  priceMin: number;
  priceMax: number;
  rating: number;
  totalCollabs: number;
  isVerified: boolean;
  isOnline: boolean;
  badges: CreatorBadge[];
  bestFor: string;
  fit: "high" | "medium" | "low";
  bio: string;
  platforms: ("instagram" | "youtube" | "reels")[];
  slotsLeft: number;
}

export interface Campaign {
  id: string;
  name: string;
  goal: CampaignGoal;
  budget: number;
  location: string;
  niche: string;
  ageGroup: string;
  status: CampaignStatus;
  shortlisted: string[];
  createdAt: Date;
}

export interface CampaignDraft {
  goal?: CampaignGoal;
  budget?: number;
  location?: string;
  niche?: string;
  ageGroup?: string;
}

export interface Message {
  id: string;
  convId: string;
  from: "business" | "creator" | "system";
  text: string;
  ts: Date;
  type?: "text" | "warning" | "proposal";
}

export interface Conversation {
  id: string;
  creatorId: string;
  campaignId?: string;
  messages: Message[];
  unread: number;
  agreedPrice?: number;
  status: "open" | "negotiating" | "agreed";
}

export interface Payment {
  id: string;
  campaignId: string;
  creatorId: string;
  amount: number;
  mode: PaymentMode;
  status: "pending" | "held" | "released";
}

export interface Deliverable {
  id: string;
  campaignId: string;
  creatorId: string;
  type: DeliverableType;
  status: DeliverableStatus;
  deadline: Date;
  uploadUrl?: string;
  revisionNotes?: string;
}

// ── Influencer-side types ────────────────────────────────────
export type UserRole = "business" | "creator";
export type RequestStatus = "pending" | "accepted" | "rejected" | "countered";

export type InfluencerScreen =
  | "inf_dashboard"
  | "inf_requests"
  | "inf_chat"
  | "inf_upload"
  | "inf_earnings"
  | "inf_profile"
  | "inf_calendar"
  | "inf_analytics";

export interface PortfolioItem {
  id: string;
  title: string;
  type: DeliverableType;
  views: number;
  engagement: number;
  thumbnail: string; // CSS color placeholder
}

export interface EarningsRecord {
  id: string;
  campaignId: string;
  businessName: string;
  amount: number;
  status: "held" | "released" | "paid";
  date: Date;
}

export interface IncomingRequest {
  convId: string;
  campaignId: string;
  businessName: string;
  campaignGoal: CampaignGoal;
  budget: number;
  deliverables: DeliverableType[];
  timeline: string;
  brief: string;
  status: RequestStatus;
  receivedAt: Date;
}

// ── Onboarding profile types ─────────────────────────────────
export interface BusinessProfile {
  businessName: string;
  industry: string;
  city: string;
  website: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  budgetRange: string;
  goals: string[];
  about: string;
}

export interface CreatorProfile {
  fullName: string;
  handle: string;
  niche: CreatorNiche;
  city: string;
  platforms: ("instagram" | "youtube" | "reels")[];
  followerRange: string;
  contentTypes: DeliverableType[];
  pricePerReel: number;
  bio: string;
}
