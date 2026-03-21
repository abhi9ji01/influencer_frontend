"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Zap, Building2, ArrowRight, ArrowLeft, Check,
  MapPin, Globe, User, Mail, Phone, Target, DollarSign, FileText,
} from "lucide-react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { BusinessProfile } from "@/types";

const STEPS = ["Business Info", "Contact", "Goals", "Review"];
const INDUSTRIES = ["Restaurant & Café", "Retail & Shopping", "Salon & Beauty", "Fitness & Gym", "Events & Hospitality", "Education", "Healthcare", "Real Estate", "Other"];
const BUDGET_RANGES = ["Under ₹10K", "₹10K – ₹50K", "₹50K – ₹1 Lakh", "₹1 Lakh+"];
const GOAL_OPTIONS = [
  { id: "awareness", label: "Brand Awareness", icon: "📢" },
  { id: "footfall", label: "Foot Traffic", icon: "🚶" },
  { id: "sales", label: "Drive Sales", icon: "💰" },
  { id: "app_installs", label: "App Installs", icon: "📱" },
];

export default function BusinessOnboarding() {
  const router = useRouter();
  const { setBusinessProfile } = useStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<BusinessProfile>>({
    goals: [],
  });

  const set = (key: keyof BusinessProfile, val: string | string[]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const toggleGoal = (id: string) =>
    setForm((prev) => {
      const goals = prev.goals || [];
      return { ...prev, goals: goals.includes(id) ? goals.filter((g) => g !== id) : [...goals, id] };
    });

  const canNext = () => {
    if (step === 0) return !!(form.businessName && form.industry && form.city);
    if (step === 1) return !!(form.contactName && form.contactEmail);
    if (step === 2) return !!(form.budgetRange && form.goals && form.goals.length > 0);
    return true;
  };

  const handleFinish = () => {
    const profile: BusinessProfile = {
      businessName: form.businessName || "",
      industry: form.industry || "",
      city: form.city || "",
      website: form.website || "",
      contactName: form.contactName || "",
      contactEmail: form.contactEmail || "",
      contactPhone: form.contactPhone || "",
      budgetRange: form.budgetRange || "",
      goals: form.goals || [],
      about: form.about || "",
    };
    setBusinessProfile(profile);
    router.push("/business");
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
          <span className="text-[9px] font-bold bg-primary/15 text-primary px-2 py-0.5 rounded-full ml-1">ONBOARDING</span>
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
                      i < step ? "grad-primary text-white" :
                      i === step ? "border-2 border-primary text-primary bg-primary/5" :
                      "border-2 border-border text-muted-foreground"
                    )}>
                      {i < step ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={cn("text-[10px] font-semibold whitespace-nowrap", i <= step ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={cn("h-0.5 flex-1 mx-2 rounded-full mb-5 transition-all", i < step ? "bg-primary" : "bg-border")} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 0: Business Info */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-4 h-4 text-primary" />
                    <h2 className="text-lg font-black tracking-tightest">Business Information</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Tell us about your business</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Business Name *</label>
                    <input
                      type="text" value={form.businessName || ""}
                      onChange={(e) => set("businessName", e.target.value)}
                      placeholder="e.g. Beat & Co."
                      className="w-full px-4 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Industry *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {INDUSTRIES.map((ind) => (
                        <button
                          key={ind}
                          onClick={() => set("industry", ind)}
                          className={cn(
                            "text-[11px] font-semibold px-3 py-2 rounded-xl border transition-all text-center",
                            form.industry === ind
                              ? "border-primary bg-primary/8 text-primary"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          {ind}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">City *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                        <input
                          type="text" value={form.city || ""}
                          onChange={(e) => set("city", e.target.value)}
                          placeholder="Mumbai"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Website</label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                        <input
                          type="url" value={form.website || ""}
                          onChange={(e) => set("website", e.target.value)}
                          placeholder="https://..."
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Contact */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-4 h-4 text-primary" />
                    <h2 className="text-lg font-black tracking-tightest">Contact Details</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">How can creators reach you?</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Contact Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="text" value={form.contactName || ""}
                        onChange={(e) => set("contactName", e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="email" value={form.contactEmail || ""}
                        onChange={(e) => set("contactEmail", e.target.value)}
                        placeholder="you@business.com"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="tel" value={form.contactPhone || ""}
                        onChange={(e) => set("contactPhone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Goals */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="w-4 h-4 text-primary" />
                    <h2 className="text-lg font-black tracking-tightest">Campaign Goals</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">What are you looking to achieve?</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Select Goals *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {GOAL_OPTIONS.map(({ id, label, icon }) => (
                        <button
                          key={id}
                          onClick={() => toggleGoal(id)}
                          className={cn(
                            "flex items-center gap-2 px-4 py-3 rounded-xl border text-left transition-all",
                            form.goals?.includes(id)
                              ? "border-primary bg-primary/8 text-foreground"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          <span className="text-lg">{icon}</span>
                          <span className="text-xs font-semibold">{label}</span>
                          {form.goals?.includes(id) && <Check className="w-3.5 h-3.5 text-primary ml-auto" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Monthly Budget *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {BUDGET_RANGES.map((b) => (
                        <button
                          key={b}
                          onClick={() => set("budgetRange", b)}
                          className={cn(
                            "text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all",
                            form.budgetRange === b
                              ? "border-primary bg-primary/8 text-primary"
                              : "border-border hover:bg-muted text-muted-foreground"
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">About your business</label>
                    <textarea
                      value={form.about || ""}
                      onChange={(e) => set("about", e.target.value)}
                      placeholder="Brief description of what you do..."
                      rows={3}
                      className="w-full px-4 py-2.5 text-sm bg-muted/50 border border-border rounded-xl focus:border-primary outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-primary" />
                    <h2 className="text-lg font-black tracking-tightest">Review & Confirm</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">Everything looks good? Let's get started!</p>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Business", value: form.businessName },
                    { label: "Industry", value: form.industry },
                    { label: "City", value: form.city },
                    { label: "Website", value: form.website || "—" },
                    { label: "Contact", value: form.contactName },
                    { label: "Email", value: form.contactEmail },
                    { label: "Phone", value: form.contactPhone || "—" },
                    { label: "Budget", value: form.budgetRange },
                    { label: "Goals", value: form.goals?.map((g) => GOAL_OPTIONS.find((o) => o.id === g)?.label).join(", ") },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <span className="text-xs text-muted-foreground font-semibold">{label}</span>
                      <span className="text-xs font-bold text-right max-w-[60%] truncate">{value}</span>
                    </div>
                  ))}
                  {form.about && (
                    <div className="pt-1">
                      <span className="text-xs text-muted-foreground font-semibold">About</span>
                      <p className="text-xs mt-1 text-foreground/80 leading-relaxed">{form.about}</p>
                    </div>
                  )}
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
                  className="flex items-center gap-1.5 grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-40"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="flex items-center gap-1.5 grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all"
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
