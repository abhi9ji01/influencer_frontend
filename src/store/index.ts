"use client";
import { create, type StateCreator } from "zustand";
import { persist, type PersistOptions } from "zustand/middleware";
import type {
  Campaign, CampaignDraft, Conversation, Message,
  Payment, Deliverable, PaymentMode, DeliverableType,
  UserRole, InfluencerScreen, IncomingRequest, EarningsRecord,
  BusinessProfile, CreatorProfile,
} from "@/types";
import { CREATORS } from "@/lib/data";

export type Screen =
  | "discover"
  | "shortlist"
  | "send_request"
  | "chat"
  | "payment"
  | "execution"
  | "campaigns"
  | "settings"
  | "analytics";

export type { InfluencerScreen };

let cid = 1, mid = 1, pid = 1, did = 1;

const REPLIES = [
  "Thanks for reaching out! Tell me more about the campaign 🙌",
  "Sounds great! What are the deliverables?",
  "I'm available next week. What's the timeline?",
  "Love this concept! Shall we lock in a price?",
  "My rate for a reel starts as listed. Let's discuss!",
];

// ── Store interface ──────────────────────────────────────────
export interface Store {
  // ── Role ─────────────────────────────────────────────────
  role: UserRole;
  setRole: (r: UserRole) => void;

  screen: Screen;
  setScreen: (s: Screen) => void;

  // ── Influencer navigation ──────────────────────────────
  infScreen: InfluencerScreen;
  setInfScreen: (s: InfluencerScreen) => void;
  activeCreatorId: string;
  setActiveCreatorId: (id: string) => void;

  draft: CampaignDraft;
  setDraft: (p: Partial<CampaignDraft>) => void;
  resetDraft: () => void;

  campaigns: Campaign[];
  activeCampaignId: string | null;
  activeCampaign: () => Campaign | undefined;
  commitCampaign: () => Campaign;
  updateStatus: (id: string, s: Campaign["status"]) => void;

  shortlist: string[];
  addShortlist: (id: string) => void;
  removeShortlist: (id: string) => void;
  clearShortlist: () => void;

  conversations: Conversation[];
  activeChatId: string | null;
  chatOpen: boolean;
  openChat: (creatorId: string) => void;
  closeChat: () => void;
  getConv: (creatorId: string) => Conversation | undefined;
  sendMsg: (convId: string, text: string) => void;
  lockDeal: (convId: string, price: number) => void;

  proposalsSent: boolean;
  sendProposals: (brief: string, timeline: string, deliverables: DeliverableType[]) => void;

  payments: Payment[];
  unlockedCreators: string[];
  pay: (creatorId: string, amount: number, mode: PaymentMode) => string;
  confirmPay: (payId: string) => void;

  deliverables: Deliverable[];
  updateDel: (id: string, s: Deliverable["status"]) => void;

  // ── Influencer actions ─────────────────────────────────
  incomingRequests: IncomingRequest[];
  acceptRequest: (convId: string) => void;
  rejectRequest: (convId: string) => void;
  counterOffer: (convId: string, price: number) => void;
  uploadDeliverable: (delId: string, url: string) => void;
  earningsHistory: EarningsRecord[];
  getCreatorDeliverables: () => Deliverable[];
  getCreatorConversations: () => Conversation[];
  getCreatorEarnings: () => number;
  infChatCreatorId: string | null;
  openInfChat: (convId: string) => void;

  // ── Onboarding profiles ─────────────────────────────────
  businessProfile: BusinessProfile | null;
  creatorProfile: CreatorProfile | null;
  setBusinessProfile: (p: BusinessProfile) => void;
  setCreatorProfile: (p: CreatorProfile) => void;
}

// ── Persist slice type ───────────────────────────────────────
type Persisted = ["zustand/persist", Partial<Store>];

// ── Implementation — typed with StateCreator ─────────────────
// This is the key fix: pass Store as both TState and TStore so
// return types are never widened to `unknown`.
const slice: StateCreator<Store, []> = (set, get) => ({
  // ── Role ─────────────────────────────────────────────────
  role: "business",
  setRole(r) { set({ role: r }); },

  // ── Navigation ───────────────────────────────────────────
  screen: "discover",
  setScreen(s) { set({ screen: s }); },

  // ── Influencer Navigation ────────────────────────────────
  infScreen: "inf_dashboard",
  setInfScreen(s) { set({ infScreen: s }); },
  activeCreatorId: "c1",
  setActiveCreatorId(id) { set({ activeCreatorId: id }); },

  // ── Draft ─────────────────────────────────────────────────
  draft: {},
  setDraft(p) { set((st) => ({ draft: { ...st.draft, ...p } })); },
  resetDraft() { set({ draft: {}, shortlist: [], proposalsSent: false }); },

  // ── Campaigns ─────────────────────────────────────────────
  campaigns: [],
  activeCampaignId: null,
  activeCampaign() {
    return get().campaigns.find((c) => c.id === get().activeCampaignId);
  },
  commitCampaign() {
    const { draft, shortlist } = get();
    const camp: Campaign = {
      id: `camp-${cid++}`,
      name: `Campaign #${cid}`,
      goal: draft.goal!,
      budget: draft.budget!,
      location: draft.location ?? "",
      niche: draft.niche ?? "",
      ageGroup: draft.ageGroup ?? "All ages",
      status: "draft",
      shortlisted: [...shortlist],
      createdAt: new Date(),
    };
    set((st) => ({ campaigns: [camp, ...st.campaigns], activeCampaignId: camp.id }));
    return camp;
  },
  updateStatus(id, status) {
    set((st) => ({
      campaigns: st.campaigns.map((c) => (c.id === id ? { ...c, status } : c)),
    }));
  },

  // ── Shortlist ─────────────────────────────────────────────
  shortlist: [],
  addShortlist(id) {
    set((st) => ({
      shortlist: st.shortlist.includes(id) ? st.shortlist : [...st.shortlist, id],
    }));
  },
  removeShortlist(id) {
    set((st) => ({ shortlist: st.shortlist.filter((x) => x !== id) }));
  },
  clearShortlist() { set({ shortlist: [] }); },

  // ── Conversations ─────────────────────────────────────────
  conversations: [],
  activeChatId: null,
  chatOpen: false,

  openChat(creatorId) {
    const { conversations, activeCampaignId } = get();
    const convId = `conv-${activeCampaignId ?? "direct"}-${creatorId}`;
    const creator = CREATORS.find((c) => c.id === creatorId)!;
    const exists = conversations.find((cv) => cv.id === convId);
    if (!exists) {
      const sysMsg: Message = {
        id: `m${mid++}`,
        convId,
        from: "system",
        text: `You're now connected with ${creator.name}. Handles are hidden until payment for your protection.`,
        ts: new Date(),
        type: "warning",
      };
      const newConv: Conversation = {
        id: convId,
        creatorId,
        campaignId: activeCampaignId ?? undefined,
        messages: [sysMsg],
        unread: 0,
        status: "open",
      };
      set((st) => ({ conversations: [...st.conversations, newConv] }));
    }
    set({ activeChatId: convId, chatOpen: true });
  },

  closeChat() { set({ chatOpen: false }); },

  getConv(creatorId) {
    const { conversations, activeCampaignId } = get();
    return conversations.find(
      (cv) =>
        cv.creatorId === creatorId &&
        cv.campaignId === (activeCampaignId ?? undefined)
    );
  },

  sendMsg(convId, text) {
    const msg: Message = {
      id: `m${mid++}`, convId, from: "business", text, ts: new Date(), type: "text",
    };
    set((st) => ({
      conversations: st.conversations.map((cv) =>
        cv.id === convId ? { ...cv, messages: [...cv.messages, msg] } : cv
      ),
    }));
    setTimeout(() => {
      const reply: Message = {
        id: `m${mid++}`,
        convId,
        from: "creator",
        text: REPLIES[Math.floor(Math.random() * REPLIES.length)],
        ts: new Date(),
        type: "text",
      };
      set((st) => ({
        conversations: st.conversations.map((cv) =>
          cv.id === convId
            ? { ...cv, messages: [...cv.messages, reply], unread: cv.unread + 1 }
            : cv
        ),
      }));
    }, 1800);
  },

  lockDeal(convId, price) {
    set((st) => ({
      conversations: st.conversations.map((cv) =>
        cv.id === convId ? { ...cv, agreedPrice: price, status: "agreed" as const } : cv
      ),
    }));
  },

  // ── Proposals ─────────────────────────────────────────────
  proposalsSent: false,
  sendProposals(brief, timeline, delTypes) {
    const { shortlist, activeCampaignId, campaigns } = get();
    const camp = campaigns.find((c) => c.id === activeCampaignId);

    const newConvs: Conversation[] = shortlist
      .filter(
        (creatorId) =>
          !get().conversations.find(
            (cv) =>
              cv.creatorId === creatorId &&
              cv.campaignId === (activeCampaignId ?? undefined)
          )
      )
      .map((creatorId): Conversation => {
        const creator = CREATORS.find((c) => c.id === creatorId)!;
        const convId = `conv-${activeCampaignId}-${creatorId}`;
        const sysMsg: Message = {
          id: `m${mid++}`, convId, from: "system",
          text: `Proposal sent to ${creator.name}. They'll respond shortly.`,
          ts: new Date(), type: "text",
        };
        return {
          id: convId, creatorId,
          campaignId: activeCampaignId ?? undefined,
          messages: [sysMsg], unread: 0, status: "open",
        };
      });

    // Generate IncomingRequest for each creator (influencer side)
    const newRequests: IncomingRequest[] = shortlist.map((creatorId): IncomingRequest => ({
      convId: `conv-${activeCampaignId}-${creatorId}`,
      campaignId: activeCampaignId ?? "",
      businessName: "Beat & Co.",
      campaignGoal: camp?.goal ?? "awareness",
      budget: camp?.budget ? Math.round(camp.budget / shortlist.length) : 5000,
      deliverables: delTypes,
      timeline,
      brief,
      status: "pending",
      receivedAt: new Date(),
    }));

    set((st) => ({
      conversations: [...st.conversations, ...newConvs],
      incomingRequests: [...st.incomingRequests, ...newRequests],
      proposalsSent: true,
    }));

    shortlist.forEach((creatorId, i) => {
      const convId = `conv-${activeCampaignId}-${creatorId}`;
      setTimeout(() => {
        const reply: Message = {
          id: `m${mid++}`, convId, from: "creator",
          text: `Hi! I reviewed your brief about "${brief.slice(0, 40)}...". ${REPLIES[i % REPLIES.length]}`,
          ts: new Date(), type: "text",
        };
        set((st) => ({
          conversations: st.conversations.map((cv) =>
            cv.id === convId
              ? { ...cv, messages: [...cv.messages, reply], unread: cv.unread + 1 }
              : cv
          ),
        }));
      }, 2500 + i * 1200);
    });

    if (activeCampaignId) get().updateStatus(activeCampaignId, "negotiating");
    get().setScreen("chat");
  },

  // ── Payments ─────────────────────────────────────────────
  payments: [],
  unlockedCreators: [],

  pay(creatorId, amount, mode) {
    const pmt: Payment = {
      id: `pay-${pid++}`,
      campaignId: get().activeCampaignId ?? "",
      creatorId, amount, mode,
      status: mode === "escrow" ? "held" : "pending",
    };
    set((st) => ({ payments: [...st.payments, pmt] }));
    return pmt.id;
  },

  confirmPay(payId) {
    const pmt = get().payments.find((p) => p.id === payId);
    if (!pmt) return;
    const newDels: Deliverable[] = [
      {
        id: `del-${did++}`, campaignId: pmt.campaignId, creatorId: pmt.creatorId,
        type: "reel", status: "pending",
        deadline: new Date(Date.now() + 7 * 86400000),
      },
      {
        id: `del-${did++}`, campaignId: pmt.campaignId, creatorId: pmt.creatorId,
        type: "story", status: "pending",
        deadline: new Date(Date.now() + 5 * 86400000),
      },
    ];
    set((st) => ({
      payments: st.payments.map((p) =>
        p.id === payId ? { ...p, status: "released" as const } : p
      ),
      unlockedCreators: [...st.unlockedCreators, pmt.creatorId],
      deliverables: [...st.deliverables, ...newDels],
    }));
    get().updateStatus(pmt.campaignId, "active");
    get().setScreen("execution");
  },

  // ── Deliverables ─────────────────────────────────────────
  deliverables: [],
  updateDel(id, status) {
    set((st) => ({
      deliverables: st.deliverables.map((d) => (d.id === id ? { ...d, status } : d)),
    }));
  },

  // ── Influencer Actions ──────────────────────────────────
  incomingRequests: [],
  earningsHistory: [],
  infChatCreatorId: null,

  openInfChat(convId) {
    set({ infChatCreatorId: convId, infScreen: "inf_chat" });
  },

  acceptRequest(convId) {
    set((st) => ({
      incomingRequests: st.incomingRequests.map((r) =>
        r.convId === convId ? { ...r, status: "accepted" as const } : r
      ),
      conversations: st.conversations.map((cv) =>
        cv.id === convId ? { ...cv, status: "negotiating" as const } : cv
      ),
    }));
  },

  rejectRequest(convId) {
    set((st) => ({
      incomingRequests: st.incomingRequests.map((r) =>
        r.convId === convId ? { ...r, status: "rejected" as const } : r
      ),
    }));
  },

  counterOffer(convId, price) {
    const msg: Message = {
      id: `m${mid++}`, convId, from: "creator",
      text: `I'd like to counter with ₹${price.toLocaleString("en-IN")}. Let me know if that works!`,
      ts: new Date(), type: "text",
    };
    set((st) => ({
      incomingRequests: st.incomingRequests.map((r) =>
        r.convId === convId ? { ...r, status: "countered" as const, budget: price } : r
      ),
      conversations: st.conversations.map((cv) =>
        cv.id === convId ? { ...cv, messages: [...cv.messages, msg], status: "negotiating" as const } : cv
      ),
    }));
    // Simulate business reply
    setTimeout(() => {
      const reply: Message = {
        id: `m${mid++}`, convId, from: "business",
        text: `Thanks for the counter! ₹${price.toLocaleString("en-IN")} sounds reasonable. Let's lock it in.`,
        ts: new Date(), type: "text",
      };
      set((st) => ({
        conversations: st.conversations.map((cv) =>
          cv.id === convId ? { ...cv, messages: [...cv.messages, reply] } : cv
        ),
      }));
    }, 2000);
  },

  uploadDeliverable(delId, url) {
    set((st) => ({
      deliverables: st.deliverables.map((d) =>
        d.id === delId ? { ...d, status: "uploaded" as const, uploadUrl: url } : d
      ),
    }));
  },

  getCreatorDeliverables() {
    return get().deliverables.filter((d) => d.creatorId === get().activeCreatorId);
  },

  getCreatorConversations() {
    return get().conversations.filter((cv) => cv.creatorId === get().activeCreatorId);
  },

  getCreatorEarnings() {
    return get().payments
      .filter((p) => p.creatorId === get().activeCreatorId)
      .reduce((sum, p) => sum + p.amount, 0);
  },

  // ── Onboarding profiles ──────────────────────────────────
  businessProfile: null,
  creatorProfile: null,
  setBusinessProfile(p) { set({ businessProfile: p }); },
  setCreatorProfile(p) { set({ creatorProfile: p }); },
});

// ── Persist config ───────────────────────────────────────────
const persistOptions: PersistOptions<Store, Partial<Store>> = {
  name: "lf-store",
  partialize: (s): Partial<Store> => ({
    role: s.role,
    draft: s.draft,
    campaigns: s.campaigns,
    shortlist: s.shortlist,
    activeCampaignId: s.activeCampaignId,
    conversations: s.conversations,
    payments: s.payments,
    unlockedCreators: s.unlockedCreators,
    deliverables: s.deliverables,
    proposalsSent: s.proposalsSent,
    screen: s.screen,
    activeChatId: s.activeChatId,
    infScreen: s.infScreen,
    activeCreatorId: s.activeCreatorId,
    incomingRequests: s.incomingRequests,
    earningsHistory: s.earningsHistory,
    businessProfile: s.businessProfile,
    creatorProfile: s.creatorProfile,
  }),
};

// ── Store export ─────────────────────────────────────────────
// The generic is ONLY on create<Store>() — NOT on persist().
// This is the correct pattern to avoid `unknown` return types.
export const useStore = create<Store>()(persist(slice, persistOptions));
