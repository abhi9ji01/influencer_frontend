"use client";

import { useState, useRef, useEffect } from "react";
import { Menu, X, LayoutGrid, Bookmark, MessageCircle, Play, ArrowLeftRight } from "lucide-react";
import Link from "next/link";
import { useStore, type Screen } from "@/store";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const NAV: { label: string; screen: Screen; icon: React.ReactNode }[] = [
  { label: "Discover Creators", screen: "discover",  icon: <LayoutGrid className="w-4 h-4" /> },
  { label: "Shortlist",         screen: "shortlist", icon: <Bookmark className="w-4 h-4" /> },
  { label: "Messages",          screen: "chat",      icon: <MessageCircle className="w-4 h-4" /> },
  { label: "Execution",         screen: "execution", icon: <Play className="w-4 h-4" /> },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { screen, setScreen, setRole, setInfScreen, shortlist, conversations } = useStore();
  const ref = useRef<HTMLDivElement>(null);
  const unread = conversations.reduce((s, c) => s + c.unread, 0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="sm:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
      >
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {open && (
        <div className="absolute top-14 left-0 right-0 bg-card border-b border-border sh-float z-50 p-3 space-y-1 anim-scale">
          {NAV.map((item) => (
            <button
              key={item.screen}
              onClick={() => { setScreen(item.screen); setOpen(false); }}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all text-left",
                screen === item.screen
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
              {item.screen === "shortlist" && shortlist.length > 0 && (
                <span className="ml-auto w-5 h-5 bg-primary text-white text-[10px] font-black rounded-full flex items-center justify-center">
                  {shortlist.length}
                </span>
              )}
              {item.screen === "chat" && unread > 0 && (
                <span className="ml-auto w-5 h-5 bg-destructive text-white text-[10px] font-black rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
          ))}
          <div className="border-t border-border pt-2 mt-2">
            <Link
              href="/influencer"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-all"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span className="text-sm font-medium">Switch to Creator View</span>
            </Link>
            <div className="flex items-center gap-3 px-4 py-2">
              <span className="text-xs text-muted-foreground">Theme:</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
