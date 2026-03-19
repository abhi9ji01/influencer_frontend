"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Lock, FileText, AlertTriangle, CheckCircle2, MessageCircle, IndianRupee } from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { timeAgo, cn } from "@/lib/utils";
import type { Message } from "@/types";

function Bubble({ msg }: { msg: Message }) {
  if (msg.from === "system") {
    return (
      <div className="flex justify-center my-2">
        <div className={cn(
          "flex items-start gap-2 text-[11px] px-3 py-2 rounded-xl max-w-xs text-center",
          msg.type === "warning"
            ? "bg-amber-50 border border-amber-200 text-amber-800"
            : "bg-muted text-muted-foreground"
        )}>
          {msg.type === "warning" && <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
          <span>{msg.text}</span>
        </div>
      </div>
    );
  }

  const isOwn = msg.from === "business";
  return (
    <div className={cn("flex gap-2 items-end", isOwn && "flex-row-reverse")}>
      {!isOwn && (
        <div className="w-6 h-6 rounded-full grad-primary flex items-center justify-center text-white text-[9px] font-black shrink-0">C</div>
      )}
      <div className={cn(
        "max-w-[72%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
        isOwn ? "grad-primary text-white rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"
      )}>
        {msg.text}
        <p className={cn("text-[10px] mt-1 opacity-60", isOwn && "text-right")}>
          {timeAgo(new Date(msg.ts))}
        </p>
      </div>
    </div>
  );
}

export function ChatScreen() {
  const { conversations, activeChatId, activeCampaignId, openChat, sendMsg, lockDeal, setScreen, shortlist } = useStore();
  const [input, setInput] = useState("");
  const [priceInput, setPriceInput] = useState("");
  const [showPriceOffer, setShowPriceOffer] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const campConvs = conversations.filter((cv) => cv.campaignId === activeCampaignId);
  const activeConv = campConvs.find((cv) => cv.id === activeChatId) || campConvs[0];
  const activeCreator = activeConv ? CREATORS.find((c) => c.id === activeConv.creatorId) : null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages]);

  // If no conversations yet, open the first shortlisted creator
  useEffect(() => {
    if (campConvs.length === 0 && shortlist.length > 0) {
      openChat(shortlist[0]);
    }
  }, []);

  const handleSend = () => {
    if (!input.trim() || !activeConv) return;
    sendMsg(activeConv.id, input.trim());
    setInput("");
  };

  const handleLockDeal = () => {
    const price = parseInt(priceInput);
    if (!activeConv || isNaN(price)) return;
    lockDeal(activeConv.id, price);
    setShowPriceOffer(false);
    setScreen("payment");
  };

  if (campConvs.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center px-5">
        <MessageCircle className="w-12 h-12 text-muted-foreground/20 mb-4" />
        <h2 className="font-black text-xl tracking-tight-2 mb-2">No conversations yet</h2>
        <p className="text-sm text-muted-foreground mb-6">Send a campaign request first, or message a creator from the Discover screen.</p>
        <button onClick={() => setScreen("discover")} className="grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all">
          Discover Creators
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex h-[calc(100vh-56px)] overflow-hidden">
      {/* Conversation list */}
      <div className="w-64 shrink-0 border-r border-border flex flex-col bg-card">
        <div className="p-4 border-b border-border">
          <h3 className="font-black text-sm tracking-tight-2">Conversations</h3>
          <p className="text-[11px] text-muted-foreground mt-0.5">{campConvs.length} active</p>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {campConvs.map((cv) => {
            const creator = CREATORS.find((c) => c.id === cv.creatorId)!;
            const lastMsg = cv.messages[cv.messages.length - 1];
            return (
              <button
                key={cv.id}
                onClick={() => openChat(creator.id)}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 hover:bg-muted/60 transition-colors border-b border-border/40 text-left",
                  activeConv?.id === cv.id && "bg-primary/5 border-l-2 border-l-primary"
                )}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-[11px] font-black shrink-0" style={{ backgroundColor: creator.headerColor }}>
                  {creator.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-bold text-xs truncate">{creator.name}</p>
                    {cv.unread > 0 && (
                      <span className="w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center shrink-0">
                        {cv.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                    {lastMsg?.text.slice(0, 38)}...
                  </p>
                  <div className={cn("text-[9px] font-bold mt-0.5",
                    cv.status === "agreed" ? "text-success" : "text-muted-foreground"
                  )}>
                    {cv.status === "agreed" ? "✓ Deal Agreed" : cv.status === "negotiating" ? "Negotiating" : "Open"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat area */}
      {activeConv && activeCreator ? (
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-card/80 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black" style={{ backgroundColor: activeCreator.headerColor }}>
              {activeCreator.initials}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-bold text-sm">{activeCreator.name}</p>
                {activeCreator.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
              </div>
              <p className="text-[11px] text-muted-foreground">{activeCreator.niche} · {activeCreator.city}</p>
            </div>
            <div className="flex items-center gap-2">
              {activeConv.status === "agreed" ? (
                <button
                  onClick={() => setScreen("payment")}
                  className="flex items-center gap-1.5 grad-primary text-white text-xs font-bold px-4 py-2 rounded-xl hover:opacity-90 transition-all"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Confirm & Pay
                </button>
              ) : (
                <button
                  onClick={() => setShowPriceOffer(true)}
                  className="flex items-center gap-1.5 border border-primary text-primary bg-primary/5 text-xs font-bold px-3 py-2 rounded-xl hover:bg-primary/10 transition-all"
                >
                  <IndianRupee className="w-3.5 h-3.5" />
                  Lock Deal
                </button>
              )}
              <button
                onClick={() => setScreen("payment")}
                className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground border border-border px-3 py-2 rounded-xl hover:bg-muted transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                Contract
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-4 flex flex-col gap-3">
            {activeConv.messages.map((msg) => (
              <Bubble key={msg.id} msg={msg} />
            ))}
            <div ref={endRef} />
          </div>

          {/* Platform protection warning */}
          <div className="px-5 py-2 bg-amber-50 border-t border-amber-200/60 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <p className="text-[10px] text-amber-700">
              <strong>Platform protection active.</strong> Handles hidden · Links blocked · Complete deal here for tracking & payment security.
            </p>
          </div>

          {/* Price lock modal */}
          {showPriceOffer && (
            <div className="px-5 py-3 border-t border-border bg-card">
              <p className="text-xs font-bold mb-2">Agree on final price for this deal:</p>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">₹</span>
                  <input
                    type="number"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder={`${activeCreator.priceMin}–${activeCreator.priceMax}`}
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold bg-muted rounded-xl border border-border focus:border-primary outline-none"
                  />
                </div>
                <button
                  onClick={handleLockDeal}
                  disabled={!priceInput}
                  className="flex items-center gap-1.5 grad-primary text-white text-xs font-bold px-4 rounded-xl disabled:opacity-40"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Lock & Pay
                </button>
                <button onClick={() => setShowPriceOffer(false)} className="text-xs text-muted-foreground px-2">Cancel</button>
              </div>
            </div>
          )}

          {/* Input */}
          {!showPriceOffer && (
            <div className="px-5 py-3 border-t border-border bg-card">
              <div className="flex items-center gap-2 bg-muted rounded-xl px-3.5 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-7 h-7 grad-primary text-white rounded-lg flex items-center justify-center disabled:opacity-40 shrink-0 transition-opacity"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <p className="text-sm">Select a conversation</p>
        </div>
      )}
    </div>
  );
}
