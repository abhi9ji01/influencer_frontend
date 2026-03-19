"use client";

import { Zap, Bell, ChevronDown, LayoutDashboard, Inbox, MessageCircle, Upload, Wallet, User, ArrowLeftRight } from "lucide-react";
import { useStore, type InfluencerScreen } from "@/store";
import { CREATORS } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV: { label: string; screen: InfluencerScreen; icon: React.ReactNode }[] = [
  { label: "Dashboard",  screen: "inf_dashboard", icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
  { label: "Requests",   screen: "inf_requests",  icon: <Inbox className="w-3.5 h-3.5" /> },
  { label: "Messages",   screen: "inf_chat",      icon: <MessageCircle className="w-3.5 h-3.5" /> },
  { label: "Upload",     screen: "inf_upload",     icon: <Upload className="w-3.5 h-3.5" /> },
  { label: "Earnings",   screen: "inf_earnings",   icon: <Wallet className="w-3.5 h-3.5" /> },
  { label: "Profile",    screen: "inf_profile",    icon: <User className="w-3.5 h-3.5" /> },
];

export function InfluencerNavbar() {
  const { infScreen, setInfScreen, setRole, activeCreatorId, incomingRequests, getCreatorConversations } = useStore();
  const creator = CREATORS.find((c) => c.id === activeCreatorId);
  const pendingRequests = incomingRequests.filter((r) => r.status === "pending" && r.convId.includes(activeCreatorId)).length;
  const unread = getCreatorConversations().reduce((s, c) => s + c.unread, 0);

  return (
    <header className="sticky top-0 z-50 h-14 bg-card/95 backdrop-blur-md sh-nav border-b border-border">
      <div className="flex items-center h-full px-5 gap-1 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-5 shrink-0">
          <div className="w-7 h-7 rounded-lg grad-primary flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white fill-white" />
          </div>
          <span className="font-black text-[15px] tracking-tightest hidden sm:block">
            local<span className="text-grad">fluence</span>
          </span>
          <span className="text-[9px] font-bold bg-accent/15 text-accent px-2 py-0.5 rounded-full hidden sm:block">CREATOR</span>
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-0.5 flex-1">
          {NAV.map((item) => (
            <button
              key={item.screen}
              onClick={() => setInfScreen(item.screen)}
              className={cn(
                "relative flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-all",
                infScreen === item.screen
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {item.icon}
              <span className="hidden sm:block">{item.label}</span>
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
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setRole("business")}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground border border-border px-2.5 py-1.5 rounded-lg hover:bg-muted transition-all"
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span className="hidden md:block">Business View</span>
          </button>
          <button className="relative w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
            <Bell className="w-4 h-4" />
            {pendingRequests > 0 && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />}
          </button>
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-black"
              style={{ backgroundColor: creator?.headerColor || "#8B5CF6" }}
            >
              {creator?.initials || "CR"}
            </div>
            <div className="hidden md:block">
              <p className="text-[12px] font-bold leading-none">{creator?.name || "Creator"}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Creator</p>
            </div>
            <ChevronDown className="w-3 h-3 text-muted-foreground hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
