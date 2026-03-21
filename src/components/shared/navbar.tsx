"use client";

import {
  Zap, ChevronDown, LayoutGrid, Bookmark, MessageCircle,
  Play, ArrowLeftRight, BarChart2, Settings, Folder,
} from "lucide-react";
import Link from "next/link";
import { useStore, type Screen } from "@/store";
import { cn } from "@/lib/utils";
import { NotificationDropdown } from "./notification-dropdown";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";

const NAV: { label: string; screen: Screen; icon: React.ReactNode }[] = [
  { label: "Discover",   screen: "discover",  icon: <LayoutGrid className="w-3.5 h-3.5" /> },
  { label: "Shortlist",  screen: "shortlist", icon: <Bookmark className="w-3.5 h-3.5" /> },
  { label: "Messages",   screen: "chat",      icon: <MessageCircle className="w-3.5 h-3.5" /> },
  { label: "Campaigns",  screen: "campaigns", icon: <Folder className="w-3.5 h-3.5" /> },
  { label: "Execution",  screen: "execution", icon: <Play className="w-3.5 h-3.5" /> },
  { label: "Analytics",  screen: "analytics", icon: <BarChart2 className="w-3.5 h-3.5" /> },
  { label: "Settings",   screen: "settings",  icon: <Settings className="w-3.5 h-3.5" /> },
];

export function Navbar() {
  const { screen, setScreen, shortlist, conversations, businessProfile } = useStore();
  const unread = conversations.reduce((s, c) => s + c.unread, 0);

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
        </div>

        {/* Mobile hamburger */}
        <MobileMenu />

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-0.5 flex-1">
          {NAV.map((item) => (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className={cn(
                "relative flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-all",
                screen === item.screen
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {item.icon}
              <span className="hidden md:block">{item.label}</span>
              {item.screen === "shortlist" && shortlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {shortlist.length}
                </span>
              )}
              {item.screen === "chat" && unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right - spacer on mobile */}
        <div className="flex-1 sm:hidden" />

        {/* Right */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/influencer"
            className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground border border-border px-2.5 py-1.5 rounded-lg hover:bg-muted transition-all"
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span className="hidden md:block">Creator View</span>
          </Link>
          <ThemeToggle />
          <NotificationDropdown />
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <div className="w-7 h-7 rounded-full grad-primary flex items-center justify-center text-white text-[11px] font-black">
              {businessProfile?.businessName?.[0]?.toUpperCase() || "B"}
            </div>
            <div className="hidden md:block">
              <p className="text-[12px] font-bold leading-none">{businessProfile?.businessName || "Business"}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{businessProfile?.industry || "Business"}</p>
            </div>
            <ChevronDown className="w-3 h-3 text-muted-foreground hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
