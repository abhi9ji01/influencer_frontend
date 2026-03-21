"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Zap, Users, ArrowRight, ArrowLeft, Check,
  MapPin, AtSign, Instagram, Youtube, FileText, IndianRupee,
} from "lucide-react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { CreatorProfile, CreatorNiche, DeliverableType } from "@/types";

const STEPS = ["Creator Info", "Platforms", "Pricing & Bio", "Review"];

const NICHES: { id: CreatorNiche; label: string; icon: string }[] = [
  { id: "Food & Dining", label: "Food & Dining", icon: "🍕" },
  { id: "Travel", label: "Travel", icon: "✈️" },
  { id: "Fitness & Wellness", label: "Fitness", icon: "💪" },
  { id: "Lifestyle", label: "Lifestyle", icon: "🌿" },
  { id: "Fashion", label: "Fashion", icon: "👗" },
  { id: "Music & Arts", label: "Music & Arts", icon: "🎵" },
  { id: "Tech & Gaming", label: "Tech & Gaming", icon: "🎮" },
  { id: "Dance", label: "Dance", icon: "💃" },
  { id: "Comedy", label: "Comedy", icon: "😂" },
  { id: "Photography", label: "Photography", icon: "📷" },
];

const PLATFORMS: { id: "instagram" | "youtube" | "reels"; label: string; icon: React.ReactNode }[] = [
  { id: "instagram", label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
  { id: "youtube", label: "YouTube", icon: <Youtube className="w-4 h-4" /> },
  { id: "reels", label: "Reels", icon: <FileText className="w-4 h-4" /> },
];

const FOLLOWER_RANGES = ["1K – 5K", "5K – 25K", "25K – 100K", "100K+"];

const CONTENT_TYPES: { id: DeliverableType; label: string; icon: string }[] = [
  { id: "reel", label: "Reels", icon: "🎬" },
  { id: "story", label: "Stories", icon: "📸" },
  { id: "post", label: "Posts", icon: "🖼️" },
];

export default function InfluencerOnboarding() {
  const router = useRouter();
  const { setCreatorProfile } = useStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<CreatorProfile>>({
    platforms: [],
    contentTypes: [],
  });

  const set = (key: keyof CreatorProfile, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const toggleArr = <T,>(key: "platforms" | "contentTypes", val: T) =>
    setForm((prev) => {
      const arr = (prev[key] as T[]) || [];
      return { ...prev, [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] };
    });

  const canNext = () => {
    if (step === 0) return !!(form.fullName && form.handle && form.niche && form.city);
    if (step === 1) return !!(form.platforms && form.platforms.length > 0 && form.followerRange && form.contentTypes && form.contentTypes.length > 0);
    if (step === 2) return !!(form.pricePerReel && form.bio);
    return true;
  };

  const handleFinish = () => {
    const profile: CreatorProfile = {
      fullName: form.fullName || "",
      handle: form.handle || "",
      niche: form.niche || "Lifestyle",
      city: form.city || "",
      platforms: form.platforms || [],
      followerRange: form.followerRange || "",
      contentTypes: form.contentTypes || [],
      pricePerReel: form.pricePerReel || 0,
      bio: form.bio || "",
    };
    setCreatorProfile(profile);
    router.push("/influencer");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="h-14 bg-card/80 backdrop-blur-xl border-b border-border/50 flex items-center px-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg grad-primary flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white fill-white" />
          </div>
          <span className="font-black text-[15px] tracking-tightest">
            local<span className="text-grad">fluence</span>
          </span>
          <span className="text-[9px] font-bold bg-accent/15 text-accent px-2 py-0.5 rounded-full ml-1">CREATOR SETUP</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-lg">
          {/* Form card */}
          <div className="bg-card border border-border rounded-2xl sh-card p-7 anim-fade">
            {/* Step indicator — inside card */}
            <div className="flex items-center mb-7">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all shrink-0",
                      i < step ? "bg-gradient-to-br from-accent to-primary text-white" :
                      i === step ? "border-2 border-accent text-accent bg-accent/5" :
                      "border-2 border-border text-muted-foreground"
                    )}>
                      {i < step ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={cn("text-[10px] font-semibold whitespace-nowrap", i <= step ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={cn("h-0.5 flex-1 mx-2 rounded-full mb-5 transition-all", i < step ? "bg-accent" : "bg-border")} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 0: Creator Info */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-accent" />
                    <h2 className="text-lg font-black tracking-tightest">Creator Profile</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Let brands discover you</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Full Name *</label>
                      <input
                        type="text" value={form.fullName || ""}
                        onChange={(e) => set("fullName", e.target.value)}
                        placeholder="Ananya Sharma"
                        className="w-full px-4 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-accent focus:ring-2 focus:ring-accent/15 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Handle *</label>
                      <div className="relative">
                        <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                        <input
                          type="text" value={form.handle || ""}
                          onChange={(e) => set("handle", e.target.value)}
                          placeholder="ananya_eats"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-accent outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Niche *</label>
                    <div className="grid grid-cols-5 gap-2">
                      {NICHES.map(({ id, label, icon }) => (
                        <button
                          key={id}
                          onClick={() => set("niche", id)}
                          className={cn(
                            "flex flex-col items-center gap-1 px-2 py-2.5 rounded-xl border text-center transition-all",
                            form.niche === id
                              ? "border-accent bg-accent/8 text-foreground"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          <span className="text-lg">{icon}</span>
                          <span className="text-[9px] font-bold leading-tight">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">City *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="text" value={form.city || ""}
                        onChange={(e) => set("city", e.target.value)}
                        placeholder="Mumbai"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-accent outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Platforms */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Instagram className="w-4 h-4 text-accent" />
                    <h2 className="text-lg font-black tracking-tightest">Platforms & Content</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Where do you create?</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Platforms *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {PLATFORMS.map(({ id, label, icon }) => (
                        <button
                          key={id}
                          onClick={() => toggleArr("platforms", id)}
                          className={cn(
                            "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
                            form.platforms?.includes(id)
                              ? "border-accent bg-accent/8 text-foreground"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          {icon}
                          <span className="text-xs font-semibold">{label}</span>
                          {form.platforms?.includes(id) && <Check className="w-3.5 h-3.5 text-accent ml-auto" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Follower Range *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {FOLLOWER_RANGES.map((r) => (
                        <button
                          key={r}
                          onClick={() => set("followerRange", r)}
                          className={cn(
                            "text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all",
                            form.followerRange === r
                              ? "border-accent bg-accent/8 text-accent"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Content Types *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {CONTENT_TYPES.map(({ id, label, icon }) => (
                        <button
                          key={id}
                          onClick={() => toggleArr("contentTypes", id)}
                          className={cn(
                            "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
                            form.contentTypes?.includes(id)
                              ? "border-accent bg-accent/8 text-foreground"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          <span className="text-lg">{icon}</span>
                          <span className="text-xs font-semibold">{label}</span>
                          {form.contentTypes?.includes(id) && <Check className="w-3.5 h-3.5 text-accent ml-auto" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Pricing & Bio */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <IndianRupee className="w-4 h-4 text-accent" />
                    <h2 className="text-lg font-black tracking-tightest">Pricing & Bio</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Set your rate and introduce yourself</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Price per Reel (₹) *</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-accent">₹</span>
                      <input
                        type="number" value={form.pricePerReel || ""}
                        onChange={(e) => set("pricePerReel", parseInt(e.target.value) || 0)}
                        placeholder="5000"
                        className="w-full pl-8 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-accent outline-none transition-all"
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">This will be visible to businesses discovering your profile</p>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Bio *</label>
                    <textarea
                      value={form.bio || ""}
                      onChange={(e) => set("bio", e.target.value)}
                      placeholder="Tell brands about yourself, your content style, and what makes you unique..."
                      rows={4}
                      className="w-full px-4 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-accent outline-none transition-all resize-none"
                    />
                    <p className="text-[10px] text-muted-foreground mt-1">{(form.bio || "").length}/300 characters</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-accent" />
                    <h2 className="text-lg font-black tracking-tightest">Review & Confirm</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Your creator profile summary</p>
                </div>

                {/* Profile preview card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-primary p-5 text-white">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-2xl border-2 border-white/30 bg-white/20 flex items-center justify-center text-lg font-black">
                        {(form.fullName || "C")[0].toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-black text-base">{form.fullName}</h3>
                        <p className="text-xs opacity-80">@{form.handle} · {form.city}</p>
                      </div>
                    </div>
                    <p className="text-xs opacity-90 leading-relaxed mb-3">{form.bio?.slice(0, 120)}{(form.bio?.length || 0) > 120 ? "..." : ""}</p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-full">{form.niche}</span>
                      <span className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-full">{form.followerRange} followers</span>
                      <span className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-full">₹{form.pricePerReel?.toLocaleString("en-IN")}/reel</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {[
                    { label: "Platforms", value: form.platforms?.join(", ") },
                    { label: "Content", value: form.contentTypes?.join(", ") },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-xs text-muted-foreground font-semibold">{label}</span>
                      <span className="text-xs font-bold capitalize">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-5 border-t border-border">
              <button
                onClick={() => step === 0 ? router.push("/") : setStep(step - 1)}
                className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {step === 0 ? "Home" : "Back"}
              </button>

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canNext()}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-accent to-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-40"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-accent to-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all"
                >
                  <Check className="w-4 h-4" />
                  Launch Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
