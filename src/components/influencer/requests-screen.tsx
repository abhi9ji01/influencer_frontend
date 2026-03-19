"use client";

import { useState } from "react";
import {
  Inbox, CheckCircle2, X, MessageCircle, IndianRupee, Clock,
  FileText, ArrowRight, Filter,
} from "lucide-react";
import { useStore } from "@/store";
import { fmtCurrency, cn, GOAL_META } from "@/lib/utils";
import type { RequestStatus } from "@/types";

const TABS: { label: string; val: RequestStatus | "all" }[] = [
  { label: "All",      val: "all" },
  { label: "Pending",  val: "pending" },
  { label: "Accepted", val: "accepted" },
  { label: "Countered",val: "countered" },
  { label: "Rejected", val: "rejected" },
];

const STATUS_STYLE: Record<RequestStatus, { label: string; tw: string }> = {
  pending:   { label: "Pending",   tw: "bg-amber-100 text-amber-700" },
  accepted:  { label: "Accepted",  tw: "bg-emerald-100 text-emerald-700" },
  rejected:  { label: "Rejected",  tw: "bg-red-100 text-red-700" },
  countered: { label: "Countered", tw: "bg-blue-100 text-blue-700" },
};

export function RequestsScreen() {
  const {
    incomingRequests, activeCreatorId,
    acceptRequest, rejectRequest, counterOffer, openInfChat,
  } = useStore();
  const [tab, setTab] = useState<RequestStatus | "all">("all");
  const [counterInputs, setCounterInputs] = useState<Record<string, string>>({});
  const [showCounter, setShowCounter] = useState<string | null>(null);

  const myRequests = incomingRequests.filter((r) => r.convId.includes(activeCreatorId));
  const filtered = tab === "all" ? myRequests : myRequests.filter((r) => r.status === tab);

  const handleCounter = (convId: string) => {
    const price = parseInt(counterInputs[convId] || "0");
    if (!isNaN(price) && price > 0) {
      counterOffer(convId, price);
      setShowCounter(null);
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-5">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <Inbox className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Campaign Requests</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest mb-1">Incoming Requests</h1>
          <p className="text-sm text-muted-foreground">
            {myRequests.length} total · {myRequests.filter((r) => r.status === "pending").length} pending
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-0.5 bg-muted/60 rounded-xl p-1 overflow-x-auto scrollbar-hide">
          {TABS.map((t) => (
            <button
              key={t.val}
              onClick={() => setTab(t.val)}
              className={cn(
                "text-[12px] font-semibold px-3 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5",
                tab === t.val
                  ? "bg-card shadow-sm text-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Filter className="w-3 h-3" />
              {t.label}
              {t.val !== "all" && (
                <span className="text-[10px] bg-muted rounded-full px-1.5">
                  {myRequests.filter((r) => r.status === t.val).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Request Cards */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Inbox className="w-12 h-12 text-muted-foreground/20 mb-4" />
            <h2 className="font-black text-lg tracking-tight-2 mb-2">No requests found</h2>
            <p className="text-sm text-muted-foreground">
              {tab === "all" ? "When businesses send you campaign requests, they'll appear here." : `No ${tab} requests.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((req, i) => (
              <div key={req.convId} className={`bg-card border border-border rounded-2xl sh-card overflow-hidden anim-up d${(i % 6) + 1}`}>
                <div className="p-5">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl grad-primary flex items-center justify-center text-white text-xs font-black shrink-0">B</div>
                      <div>
                        <p className="font-bold text-sm">{req.businessName}</p>
                        <p className="text-[11px] text-muted-foreground">{GOAL_META[req.campaignGoal].icon} {GOAL_META[req.campaignGoal].label}</p>
                      </div>
                    </div>
                    <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full", STATUS_STYLE[req.status].tw)}>
                      {STATUS_STYLE[req.status].label}
                    </span>
                  </div>

                  {/* Brief */}
                  <p className="text-[12px] text-muted-foreground leading-relaxed mb-3 line-clamp-2">{req.brief}</p>

                  {/* Details row */}
                  <div className="flex items-center gap-4 flex-wrap mb-4">
                    <div className="flex items-center gap-1.5 text-xs">
                      <IndianRupee className="w-3.5 h-3.5 text-primary" />
                      <span className="font-bold">{fmtCurrency(req.budget)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{req.timeline || "Flexible"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{req.deliverables.join(", ")}</span>
                    </div>
                  </div>

                  {/* Counter offer input */}
                  {showCounter === req.convId && (
                    <div className="flex items-center gap-2 mb-3 p-3 bg-muted/50 rounded-xl">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">₹</span>
                        <input
                          type="number"
                          value={counterInputs[req.convId] || ""}
                          onChange={(e) => setCounterInputs((p) => ({ ...p, [req.convId]: e.target.value }))}
                          placeholder="Your price"
                          className="w-full pl-7 pr-3 py-2 text-sm font-bold bg-card rounded-xl border border-border focus:border-primary outline-none"
                        />
                      </div>
                      <button
                        onClick={() => handleCounter(req.convId)}
                        className="flex items-center gap-1.5 grad-primary text-white text-xs font-bold px-4 py-2 rounded-xl"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        Send
                      </button>
                      <button onClick={() => setShowCounter(null)} className="text-xs text-muted-foreground px-2">Cancel</button>
                    </div>
                  )}

                  {/* Actions */}
                  {req.status === "pending" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => acceptRequest(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Accept
                      </button>
                      <button
                        onClick={() => setShowCounter(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl border border-primary text-primary bg-primary/5 hover:bg-primary/10 transition-all"
                      >
                        <IndianRupee className="w-3.5 h-3.5" />
                        Counter Offer
                      </button>
                      <button
                        onClick={() => openInfChat(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-border hover:bg-muted transition-all text-muted-foreground"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Message
                      </button>
                      <button
                        onClick={() => rejectRequest(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-all text-muted-foreground ml-auto"
                      >
                        <X className="w-3.5 h-3.5" />
                        Decline
                      </button>
                    </div>
                  )}
                  {req.status === "accepted" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openInfChat(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl grad-primary text-white hover:opacity-90 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Continue Discussion
                      </button>
                    </div>
                  )}
                  {req.status === "countered" && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Counter offer sent · Waiting for response</span>
                      <button
                        onClick={() => openInfChat(req.convId)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-border hover:bg-muted transition-all ml-auto"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Chat
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
