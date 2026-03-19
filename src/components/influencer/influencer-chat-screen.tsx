"use client";

import { useState, useRef, useEffect } from "react";
import { Send, AlertTriangle, CheckCircle2, MessageCircle, ArrowLeft } from "lucide-react";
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

  // From the CREATOR's perspective: "creator" messages are "own"
  const isOwn = msg.from === "creator";
  return (
    <div className={cn("flex gap-2 items-end", isOwn && "flex-row-reverse")}>
      {!isOwn && (
        <div className="w-6 h-6 rounded-full grad-primary flex items-center justify-center text-white text-[9px] font-black shrink-0">B</div>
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

export function InfluencerChatScreen() {
  const {
    conversations, activeCreatorId, infChatCreatorId,
    sendMsg, setInfScreen, openInfChat,
  } = useStore();
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const myConvs = conversations.filter((cv) => cv.creatorId === activeCreatorId);
  const activeConv = infChatCreatorId
    ? myConvs.find((cv) => cv.id === infChatCreatorId) || myConvs[0]
    : myConvs[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages]);

  const handleSend = () => {
    if (!input.trim() || !activeConv) return;
    // Send as "creator" — manually push
    const msg: Message = {
      id: `cm-${Date.now()}`,
      convId: activeConv.id,
      from: "creator",
      text: input.trim(),
      ts: new Date(),
      type: "text",
    };
    // We need to directly update conversations since sendMsg sends as "business"
    useStore.setState((st) => ({
      conversations: st.conversations.map((cv) =>
        cv.id === activeConv.id ? { ...cv, messages: [...cv.messages, msg] } : cv
      ),
    }));
    setInput("");

    // Simulate business reply
    setTimeout(() => {
      const replies = [
        "Great, thanks for getting back to us!",
        "Sounds perfect. Let's finalize the details.",
        "We appreciate your quick response! 🙌",
        "Can you share some of your recent work?",
        "Let's discuss the timeline in more detail.",
      ];
      const reply: Message = {
        id: `bm-${Date.now()}`,
        convId: activeConv.id,
        from: "business",
        text: replies[Math.floor(Math.random() * replies.length)],
        ts: new Date(),
        type: "text",
      };
      useStore.setState((st) => ({
        conversations: st.conversations.map((cv) =>
          cv.id === activeConv.id ? { ...cv, messages: [...cv.messages, reply] } : cv
        ),
      }));
    }, 2000);
  };

  if (myConvs.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center px-5">
        <MessageCircle className="w-12 h-12 text-muted-foreground/20 mb-4" />
        <h2 className="font-black text-xl tracking-tight-2 mb-2">No conversations yet</h2>
        <p className="text-sm text-muted-foreground mb-6">Once you accept campaign requests, you can chat with businesses here.</p>
        <button onClick={() => setInfScreen("inf_requests")} className="grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all">
          View Requests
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
          <p className="text-[11px] text-muted-foreground mt-0.5">{myConvs.length} active</p>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {myConvs.map((cv) => {
            const lastMsg = cv.messages[cv.messages.length - 1];
            return (
              <button
                key={cv.id}
                onClick={() => openInfChat(cv.id)}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 hover:bg-muted/60 transition-colors border-b border-border/40 text-left",
                  activeConv?.id === cv.id && "bg-primary/5 border-l-2 border-l-primary"
                )}
              >
                <div className="w-9 h-9 rounded-xl grad-primary flex items-center justify-center text-white text-[11px] font-black shrink-0">B</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-bold text-xs truncate">Beat & Co.</p>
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
      {activeConv ? (
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-card/80 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-xl grad-primary flex items-center justify-center text-white font-black">B</div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-bold text-sm">Beat & Co.</p>
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
              </div>
              <p className="text-[11px] text-muted-foreground">Business · Campaign #{activeConv.campaignId?.replace("camp-", "")}</p>
            </div>
            {activeConv.status === "agreed" && (
              <span className="flex items-center gap-1.5 text-xs font-bold text-success bg-success/10 px-3 py-1.5 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Deal Locked
              </span>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-4 flex flex-col gap-3">
            {activeConv.messages.map((msg) => (
              <Bubble key={msg.id} msg={msg} />
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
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
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <p className="text-sm">Select a conversation</p>
        </div>
      )}
    </div>
  );
}
