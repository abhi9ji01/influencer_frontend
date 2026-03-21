"use client";

import {
  Zap, ChevronDown, LayoutDashboard, Inbox, MessageCircle,
  Upload, Wallet, User, ArrowLeftRight, Menu, X, Calendar, BarChart2,
  MoreHorizontal,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useStore, type InfluencerScreen } from "@/store";
import { CREATORS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { NotificationDropdown } from "@/components/shared/notification-dropdown";
import { ThemeToggle } from "@/components/shared/theme-toggle";

/* Primary items always visible in the navbar */
const PRIMARY_NAV: { label: string; screen: InfluencerScreen; icon: React.ReactNode }[] = [
  { label: "Dashboard",  screen: "inf_dashboard",  icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
  { label: "Requests",   screen: "inf_requests",   icon: <Inbox className="w-3.5 h-3.5" /> },
  { label: "Messages",   screen: "inf_chat",       icon: <MessageCircle className="w-3.5 h-3.5" /> },
  { label: "Upload",     screen: "inf_upload",      icon: <Upload className="w-3.5 h-3.5" /> },
  { label: "Earnings",   screen: "inf_earnings",    icon: <Wallet className="w-3.5 h-3.5" /> },
];

/* Secondary items collapsed into "More" dropdown */
const MORE_NAV: { label: string; screen: InfluencerScreen; icon: React.ReactNode }[] = [
  { label: "Calendar",   screen: "inf_calendar",    icon: <Calendar className="w-3.5 h-3.5" /> },
  { label: "Analytics",  screen: "inf_analytics",   icon: <BarChart2 className="w-3.5 h-3.5" /> },
  { label: "Profile",    screen: "inf_profile",     icon: <User className="w-3.5 h-3.5" /> },
];

const ALL_NAV = [...PRIMARY_NAV, ...MORE_NAV];

export function InfluencerNavbar() {
  const { infScreen, setInfScreen, activeCreatorId, incomingRequests, getCreatorConversations, setActiveCreatorId, creatorProfile } = useStore();
  const creator = CREATORS.find((c) => c.id === activeCreatorId);
  const displayName = creatorProfile?.fullName || creator?.name || "Creator";
  const displayInitials = displayName[0]?.toUpperCase() || "C";
  const pendingRequests = incomingRequests.filter((r) => r.status === "pending" && r.convId.includes(activeCreatorId)).length;
  const unread = getCreatorConversations().reduce((s, c) => s + c.unread, 0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [creatorPicker, setCreatorPicker] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isMoreActive = MORE_NAV.some((item) => item.screen === infScreen);

  return (
    <header className="sticky top-0 z-50 h-14 bg-card/95 backdrop-blur-md sh-nav border-b border-border">
      <div className="flex items-center h-full px-4 gap-0.5 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-3 shrink-0">
          <div className="w-7 h-7 rounded-lg grad-primary flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white fill-white" />
          </div>
          <span className="font-black text-[15px] tracking-tightest hidden lg:block">
            local<span className="text-grad">fluence</span>
          </span>
        </Link>
        <span className="text-[9px] font-bold bg-accent/15 text-accent px-1.5 py-0.5 rounded-full hidden md:block mr-2 shrink-0">CREATOR</span>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="sm:hidden w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Desktop Nav — primary items */}
        <nav className="hidden sm:flex items-center gap-0.5 flex-1 min-w-0">
          {PRIMARY_NAV.map((item) => (
            <button
              key={item.screen}
              onClick={() => setInfScreen(item.screen)}
              className={cn(
                "relative flex items-center gap-1 text-[12px] font-medium px-2 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0",
                infScreen === item.screen
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {item.icon}
              <span className="hidden lg:block">{item.label}</span>
              {item.screen === "inf_requests" && pendingRequests > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {pendingRequests}
                </span>
              )}
              {item.screen === "inf_chat" && unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
          ))}

          {/* More dropdown */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={cn(
                "flex items-center gap-1 text-[12px] font-medium px-2 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0",
                isMoreActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <MoreHorizontal className="w-3.5 h-3.5" />
              <span className="hidden lg:block">More</span>
            </button>
            {moreOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
                <div className="absolute left-0 top-9 w-44 bg-card border border-border rounded-xl sh-float z-50 overflow-hidden anim-scale">
                  {MORE_NAV.map((item) => (
                    <button
                      key={item.screen}
                      onClick={() => { setInfScreen(item.screen); setMoreOpen(false); }}
                      className={cn(
                        "flex items-center gap-2.5 w-full px-3 py-2.5 text-xs font-medium hover:bg-muted/60 transition-colors text-left",
                        infScreen === item.screen && "bg-primary/5 text-primary font-semibold"
                      )}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        <div className="flex-1 sm:hidden" />

        {/* Right */}
        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href="/business"
            className="hidden md:flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground border border-border px-2 py-1.5 rounded-lg hover:bg-muted transition-all"
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span className="hidden lg:block">Business</span>
          </Link>
          <ThemeToggle />
          <NotificationDropdown />
          <div className="relative flex items-center gap-1.5 pl-1.5 border-l border-border">
            <button
              onClick={() => setCreatorPicker(!creatorPicker)}
              className="flex items-center gap-1.5"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-black"
                style={{ backgroundColor: creator?.headerColor || "#8B5CF6" }}
              >
                {displayInitials}
              </div>
              <ChevronDown className="w-3 h-3 text-muted-foreground hidden lg:block" />
            </button>

            {/* Creator Picker Dropdown */}
            {creatorPicker && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCreatorPicker(false)} />
                <div className="absolute right-0 top-10 w-64 bg-card border border-border rounded-2xl sh-float z-50 overflow-hidden anim-scale">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-xs font-bold">Switch Creator Profile</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Demo as different creators</p>
                  </div>
                  <div className="max-h-64 overflow-y-auto scrollbar-hide">
                    {CREATORS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => { setActiveCreatorId(c.id); setCreatorPicker(false); }}
                        className={cn(
                          "flex items-center gap-3 w-full px-4 py-2.5 hover:bg-muted/60 transition-colors text-left",
                          c.id === activeCreatorId && "bg-primary/5"
                        )}
                      >
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0"
                          style={{ backgroundColor: c.headerColor }}
                        >
                          {c.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold truncate">{c.name}</p>
                          <p className="text-[10px] text-muted-foreground">{c.niche} · {c.tier}</p>
                        </div>
                        {c.id === activeCreatorId && (
                          <span className="text-[9px] font-bold text-primary">Active</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="sm:hidden absolute top-14 left-0 right-0 bg-card border-b border-border sh-float z-50 p-3 space-y-1 anim-scale">
          {ALL_NAV.map((item) => (
            <button
              key={item.screen}
              onClick={() => { setInfScreen(item.screen); setMobileOpen(false); }}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all text-left",
                infScreen === item.screen
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
          <div className="border-t border-border pt-2 mt-2">
            <Link
              href="/business"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-all"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span className="text-sm font-medium">Switch to Business View</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
