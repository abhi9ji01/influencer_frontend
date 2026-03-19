"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bell, Inbox, MessageCircle, CheckCircle2, CreditCard,
  Star, Zap, X,
} from "lucide-react";
import { useStore } from "@/store";
import { cn, timeAgo } from "@/lib/utils";

interface Notification {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  time: Date;
  read: boolean;
  type: "request" | "payment" | "message" | "system";
}

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { incomingRequests, conversations, payments, role } = useStore();

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Generate notifications from store data
  const notifications: Notification[] = [
    ...incomingRequests.filter((r) => r.status === "pending").map((r): Notification => ({
      id: `req-${r.convId}`,
      icon: <Inbox className="w-3.5 h-3.5" />,
      title: "New Campaign Request",
      desc: `${r.businessName} wants to collaborate — ${r.brief.slice(0, 40)}...`,
      time: new Date(r.receivedAt),
      read: false,
      type: "request",
    })),
    ...payments.filter((p) => p.status === "released").slice(0, 3).map((p): Notification => ({
      id: `pay-${p.id}`,
      icon: <CreditCard className="w-3.5 h-3.5" />,
      title: "Payment Released",
      desc: `₹${p.amount.toLocaleString("en-IN")} has been released`,
      time: new Date(),
      read: true,
      type: "payment",
    })),
    ...conversations.filter((cv) => cv.unread > 0).slice(0, 3).map((cv): Notification => ({
      id: `msg-${cv.id}`,
      icon: <MessageCircle className="w-3.5 h-3.5" />,
      title: "New Message",
      desc: cv.messages[cv.messages.length - 1]?.text.slice(0, 50) + "...",
      time: new Date(cv.messages[cv.messages.length - 1]?.ts || Date.now()),
      read: false,
      type: "message",
    })),
    // Static fallback notifications
    {
      id: "sys-1",
      icon: <Zap className="w-3.5 h-3.5" />,
      title: "Welcome to Localfluence!",
      desc: "Start building campaigns and connecting with creators.",
      time: new Date(Date.now() - 86400000),
      read: true,
      type: "system",
    },
    {
      id: "sys-2",
      icon: <Star className="w-3.5 h-3.5" />,
      title: "Profile Tip",
      desc: "Complete your profile to attract better business matches.",
      time: new Date(Date.now() - 172800000),
      read: true,
      type: "system",
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const typeColors = {
    request: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    payment: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    message: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
    system: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-10 w-80 bg-card border border-border rounded-2xl sh-float z-50 overflow-hidden anim-scale">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm">Notifications</h3>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">{unreadCount} new</span>
              )}
            </div>
            <button onClick={() => setOpen(false)} className="w-6 h-6 rounded-full hover:bg-muted flex items-center justify-center">
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto scrollbar-hide divide-y divide-border/50">
            {notifications.map((n) => (
              <div key={n.id} className={cn("flex items-start gap-3 px-4 py-3 hover:bg-muted/40 transition-colors", !n.read && "bg-primary/3")}>
                <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5", typeColors[n.type])}>
                  {n.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold truncate">{n.title}</p>
                    {!n.read && <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{n.desc}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-1">{timeAgo(n.time)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-border bg-muted/30">
            <button className="text-[11px] font-semibold text-primary hover:underline w-full text-center">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
