"use client";

import { useState } from "react";
import { Lock, Shield, CreditCard, CheckCircle2, Clock, AlertCircle, Star, ArrowRight, BarChart2, Upload } from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { fmtCurrency, cn } from "@/lib/utils";
import type { PaymentMode } from "@/types";

// ── Payment Screen ──────────────────────────────────────────────
export function PaymentScreen() {
  const { conversations, activeCampaignId, shortlist, pay, confirmPay } = useStore();
  const [mode, setMode] = useState<PaymentMode>("escrow");
  const [payingId, setPayingId] = useState<string | null>(null);

  const agreedConvs = conversations.filter(
    (cv) => cv.campaignId === activeCampaignId && cv.status === "agreed" && cv.agreedPrice
  );

  // If no agreed convs, show all shortlisted with suggested prices
  const targets = agreedConvs.length > 0
    ? agreedConvs.map((cv) => ({ creatorId: cv.creatorId, price: cv.agreedPrice! }))
    : shortlist.map((id) => {
        const c = CREATORS.find((cr) => cr.id === id)!;
        return { creatorId: id, price: c.priceMin };
      });

  const total = targets.reduce((s, t) => s + t.price, 0);
  const platform = Math.round(total * 0.15);
  const grand = total + platform;

  const handlePay = () => {
    targets.forEach((t) => {
      const payId = pay(t.creatorId, t.price + Math.round(t.price * 0.15), mode);
      if (payId) {
        setTimeout(() => confirmPay(payId), 800);
      }
    });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-xl mx-auto px-5 py-8">
        <div className="flex items-center gap-2 mb-1">
          <Lock className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Deal Lock</span>
        </div>
        <h1 className="text-2xl font-black tracking-tightest mb-1">Confirm & Pay</h1>
        <p className="text-sm text-muted-foreground mb-6">
          After payment, creator handles and contact info will be unlocked.
        </p>

        {/* Payment mode */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5 mb-4">
          <h3 className="font-bold text-sm mb-3">Payment Method</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                val: "escrow" as PaymentMode,
                label: "Escrow",
                badge: "Recommended",
                desc: "Held safely until content is delivered & approved",
                icon: <Shield className="w-5 h-5" />,
              },
              {
                val: "full" as PaymentMode,
                label: "Full Upfront",
                badge: undefined,
                desc: "Pay now and get started immediately",
                icon: <CreditCard className="w-5 h-5" />,
              },
            ].map(({ val, label, badge, desc, icon }) => (
              <button
                key={val}
                onClick={() => setMode(val)}
                className={cn(
                  "flex flex-col items-start gap-2 p-4 rounded-xl border-2 text-left transition-all",
                  mode === val ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                )}
              >
                <div className={cn("p-2 rounded-lg", mode === val ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                  {icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p className="font-bold text-sm">{label}</p>
                    {badge && <span className="text-[9px] font-black bg-success/15 text-success px-1.5 py-0.5 rounded-full">{badge}</span>}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden mb-4">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-bold text-sm">Order Summary</h3>
          </div>
          <div className="p-5 space-y-3">
            {targets.map(({ creatorId, price }) => {
              const creator = CREATORS.find((c) => c.id === creatorId)!;
              return (
                <div key={creatorId} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black" style={{ backgroundColor: creator.headerColor }}>
                      {creator.initials}
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{creator.name}</p>
                      <p className="text-[10px] text-muted-foreground">{creator.niche}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold">{fmtCurrency(price)}</p>
                </div>
              );
            })}
            <div className="border-t border-border pt-3 space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Subtotal</span>
                <span>{fmtCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Platform fee (15%)</span>
                <span>{fmtCurrency(platform)}</span>
              </div>
              <div className="flex justify-between text-sm font-black pt-1.5 border-t border-border">
                <span>Total</span>
                <span className="text-gradient">{fmtCurrency(grand)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unlock preview */}
        <div className="flex items-start gap-3 bg-success/5 border border-success/20 rounded-xl p-4 mb-5">
          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-success">After payment you unlock:</p>
            <ul className="text-[11px] text-foreground/70 mt-1.5 space-y-0.5">
              <li>✓ Full Instagram/YouTube handles</li>
              <li>✓ Direct contact details</li>
              <li>✓ Campaign execution dashboard</li>
              <li>✓ Deliverable tracking & approval</li>
            </ul>
          </div>
        </div>

        <button
          onClick={handlePay}
          className="w-full flex items-center justify-center gap-2 grad-primary text-white font-black py-4 rounded-xl hover:opacity-90 active:scale-[0.99] transition-all text-sm sh-card"
        >
          <Lock className="w-4 h-4" />
          {mode === "escrow" ? `Hold ${fmtCurrency(grand)} in Escrow` : `Pay ${fmtCurrency(grand)} Now`}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ── Execution Dashboard ────────────────────────────────────────
export function ExecutionScreen() {
  const { deliverables, updateDel, unlockedCreators, activeCampaignId, campaigns } = useStore();
  const campDels = deliverables.filter((d) => d.campaignId === activeCampaignId);
  const camp = campaigns.find((c) => c.id === activeCampaignId);

  const STATUS_META = {
    pending:           { label: "Pending",     tw: "bg-muted text-muted-foreground" },
    uploaded:          { label: "Uploaded",    tw: "bg-blue-100 text-blue-700" },
    approved:          { label: "Approved",    tw: "bg-success/15 text-success" },
    revision:          { label: "Needs Revision", tw: "bg-orange-100 text-orange-700" },
    completed:         { label: "Completed",   tw: "bg-success/15 text-success" },
  };

  const DEL_ICONS = { reel: "🎬", story: "📸", post: "🖼️" };

  if (campDels.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center px-5">
        <BarChart2 className="w-12 h-12 text-muted-foreground/20 mb-4" />
        <h2 className="font-black text-xl tracking-tight-2 mb-2">No active campaigns</h2>
        <p className="text-sm text-muted-foreground mb-6">Complete a payment to activate campaign execution tracking.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto px-5 py-6">
        <div className="flex items-center gap-2 mb-1">
          <BarChart2 className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Campaign Execution</span>
        </div>
        <h1 className="text-2xl font-black tracking-tightest mb-1">{camp?.name || "Active Campaign"}</h1>
        <p className="text-sm text-muted-foreground mb-6">Track deliverables, deadlines, and content approvals.</p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total",     val: campDels.length,                                          color: "text-foreground" },
            { label: "Pending",   val: campDels.filter((d) => d.status === "pending").length,    color: "text-muted-foreground" },
            { label: "Uploaded",  val: campDels.filter((d) => d.status === "uploaded").length,   color: "text-blue-600" },
            { label: "Approved",  val: campDels.filter((d) => d.status === "approved" || d.status === "completed").length, color: "text-success" },
          ].map(({ label, val, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-3 sh-card text-center">
              <p className={cn("text-2xl font-black tracking-tightest", color)}>{val}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Deliverables list */}
        <div className="space-y-3">
          {campDels.map((del) => {
            const creator = CREATORS.find((c) => c.id === del.creatorId)!;
            const isUnlocked = unlockedCreators.includes(del.creatorId);
            const deadline = new Date(del.deadline);
            const isOverdue = deadline < new Date() && del.status === "pending";

            return (
              <div key={del.id} className="bg-card border border-border rounded-2xl sh-card p-4 flex items-center gap-4">
                {/* Creator */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0" style={{ backgroundColor: creator.headerColor }}>
                  {creator.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-sm">{creator.name}</p>
                    <span className="text-lg">{DEL_ICONS[del.type]}</span>
                    <span className="text-[11px] font-semibold capitalize text-muted-foreground">{del.type}</span>
                    {isUnlocked && (
                      <span className="text-[10px] bg-success/10 text-success font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Unlocked
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className={cn("flex items-center gap-1 text-[11px]", isOverdue ? "text-destructive" : "text-muted-foreground")}>
                      <Clock className="w-3 h-3" />
                      Due {deadline.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      {isOverdue && " (overdue)"}
                    </div>
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", STATUS_META[del.status].tw)}>
                      {STATUS_META[del.status].label}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 shrink-0">
                  {del.status === "pending" && (
                    <button
                      onClick={() => updateDel(del.id, "uploaded")}
                      className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-border hover:bg-muted transition-all"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Mark Uploaded
                    </button>
                  )}
                  {del.status === "uploaded" && (
                    <>
                      <button
                        onClick={() => updateDel(del.id, "approved")}
                        className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20 transition-all"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => updateDel(del.id, "revision")}
                        className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-orange-200 text-orange-600 hover:bg-orange-50 transition-all"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        Revision
                      </button>
                    </>
                  )}
                  {(del.status === "approved" || del.status === "completed") && (
                    <button
                      onClick={() => updateDel(del.id, "completed")}
                      className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-success/10 text-success"
                    >
                      <Star className="w-3.5 h-3.5" />
                      Rate Creator
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
