"use client";

import { useState } from "react";
import {
  Wallet, TrendingUp, ArrowDown, ArrowUp, CreditCard, Building,
  CheckCircle2, Clock, IndianRupee, Banknote,
} from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { fmtCurrency, cn } from "@/lib/utils";
import { toast } from "sonner";

export function EarningsScreen() {
  const { payments, activeCreatorId, campaigns } = useStore();
  const myPayments = payments.filter((p) => p.creatorId === activeCreatorId);
  const totalEarnings = myPayments.reduce((sum, p) => sum + p.amount, 0);
  const held = myPayments.filter((p) => p.status === "held").reduce((sum, p) => sum + p.amount, 0);
  const released = myPayments.filter((p) => p.status === "released").reduce((sum, p) => sum + p.amount, 0);
  const [withdrawing, setWithdrawing] = useState(false);

  const handleWithdraw = () => {
    setWithdrawing(true);
    setTimeout(() => {
      setWithdrawing(false);
      toast.success("Withdrawal requested!", {
        description: `₹${(released || 12500).toLocaleString("en-IN")} will be transferred within 2 business days.`,
      });
    }, 1500);
  };

  // Simulated monthly data
  const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  const monthEarnings = [3200, 5400, 4100, 7800, 6200, totalEarnings || 4500];
  const maxE = Math.max(...monthEarnings, 1);

  // Simulated transaction history (use real payments + some mock)
  const transactions = [
    ...myPayments.map((p) => ({
      id: p.id,
      campaign: campaigns.find((c) => c.id === p.campaignId)?.name || "Campaign",
      amount: p.amount,
      status: p.status,
      date: new Date(Date.now() - Math.random() * 30 * 86400000),
    })),
    // Add some mock transactions if empty
    ...(myPayments.length === 0 ? [
      { id: "mock-1", campaign: "Summer Food Festival", amount: 5500, status: "paid" as const, date: new Date(2026, 1, 15) },
      { id: "mock-2", campaign: "Adventure Weekend", amount: 8000, status: "paid" as const, date: new Date(2026, 0, 22) },
      { id: "mock-3", campaign: "New Year Sale", amount: 4000, status: "released" as const, date: new Date(2025, 11, 10) },
    ] : []),
  ];

  const STATUS_STYLE = {
    pending:  { label: "Pending",  tw: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400", icon: <Clock className="w-3 h-3" /> },
    held:     { label: "In Escrow", tw: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400", icon: <Building className="w-3 h-3" /> },
    released: { label: "Released", tw: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400", icon: <CheckCircle2 className="w-3 h-3" /> },
    paid:     { label: "Paid Out", tw: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400", icon: <CheckCircle2 className="w-3 h-3" /> },
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-6">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <Wallet className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Earnings</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest mb-1">Your Earnings</h1>
          <p className="text-sm text-muted-foreground">Track income, payouts, and transaction history</p>
        </div>

        {/* Total Earnings Card */}
        <div className="relative overflow-hidden rounded-2xl grad-primary p-6 text-white anim-up">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-10 translate-x-10" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
          <div className="relative z-10">
            <p className="text-sm opacity-80 mb-1">Total Earnings</p>
            <p className="text-4xl font-black tracking-tightest">{fmtCurrency(totalEarnings || 17500)}</p>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUp className="w-3 h-3" />
                </div>
                <div>
                  <p className="text-[10px] opacity-70">Released</p>
                  <p className="text-xs font-bold">{fmtCurrency(released || 12500)}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Clock className="w-3 h-3" />
                </div>
                <div>
                  <p className="text-[10px] opacity-70">In Escrow</p>
                  <p className="text-xs font-bold">{fmtCurrency(held || 5000)}</p>
                </div>
              </div>
              {/* Withdraw button */}
              <button
                onClick={handleWithdraw}
                disabled={withdrawing}
                className="ml-auto flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-xl transition-all active:scale-95 disabled:opacity-50"
              >
                <Banknote className="w-4 h-4" />
                {withdrawing ? "Processing..." : "Withdraw"}
              </button>
            </div>
          </div>
        </div>

        {/* Monthly Chart */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-sm">Monthly Breakdown</h3>
          </div>
          <div className="flex items-end gap-3 h-36">
            {months.map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1.5">
                <p className="text-[10px] font-bold text-foreground">{fmtCurrency(monthEarnings[i]).replace("₹", "₹")}</p>
                <div
                  className={cn("w-full rounded-xl transition-all", i === months.length - 1 ? "grad-primary" : "bg-primary/15")}
                  style={{ height: `${(monthEarnings[i] / maxE) * 100}%`, minHeight: 8 }}
                />
                <span className="text-[10px] text-muted-foreground font-semibold">{month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Payment Method</h3>
            </div>
            <button className="text-[11px] font-semibold text-primary hover:underline">Edit</button>
          </div>
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Building className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold">UPI - ananya@paytm</p>
              <p className="text-[10px] text-muted-foreground">Payouts processed within 2 business days</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto" />
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-sm">Transaction History</h3>
            </div>
          </div>
          <div className="divide-y divide-border">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30 transition-colors">
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center",
                  tx.status === "released" || tx.status === "paid" ? "bg-emerald-50 text-emerald-600" :
                  tx.status === "held" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
                )}>
                  {tx.status === "released" || tx.status === "paid" ? <ArrowDown className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{tx.campaign}</p>
                  <p className="text-[10px] text-muted-foreground">{tx.date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold">{fmtCurrency(tx.amount)}</p>
                  <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-0.5",
                    STATUS_STYLE[tx.status as keyof typeof STATUS_STYLE]?.tw || "bg-muted text-muted-foreground"
                  )}>
                    {STATUS_STYLE[tx.status as keyof typeof STATUS_STYLE]?.icon}
                    {STATUS_STYLE[tx.status as keyof typeof STATUS_STYLE]?.label || tx.status}
                  </span>
                </div>
              </div>
            ))}
            {transactions.length === 0 && (
              <div className="px-5 py-8 text-center">
                <p className="text-xs text-muted-foreground">No transactions yet</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
