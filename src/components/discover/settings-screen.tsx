"use client";

import { useState } from "react";
import {
  Settings, User, Bell, Palette, Shield, Globe,
  Save, CheckCircle2, Building, Mail, Phone, MapPin,
  Camera, CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/shared/theme-toggle";

type Tab = "profile" | "notifications" | "billing" | "preferences";

const TABS: { label: string; val: Tab; icon: React.ReactNode }[] = [
  { label: "Business Profile", val: "profile", icon: <User className="w-4 h-4" /> },
  { label: "Notifications",    val: "notifications", icon: <Bell className="w-4 h-4" /> },
  { label: "Billing",          val: "billing", icon: <CreditCard className="w-4 h-4" /> },
  { label: "Preferences",      val: "preferences", icon: <Palette className="w-4 h-4" /> },
];

export function SettingsScreen() {
  const [tab, setTab] = useState<Tab>("profile");
  const [businessName, setBusinessName] = useState("Beat & Co.");
  const [email, setEmail] = useState("hello@beatandco.in");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [location, setLocation] = useState("Dehradun, Uttarakhand");
  const [bio, setBio] = useState("We're a local agency connecting brands with authentic creators in Uttarakhand and beyond.");
  const [notifRequests, setNotifRequests] = useState(true);
  const [notifMessages, setNotifMessages] = useState(true);
  const [notifPayments, setNotifPayments] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);

  const handleSave = () => {
    toast.success("Settings saved!", { description: "Your changes have been applied." });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-5">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <Settings className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Settings</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest">Account Settings</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your business profile and preferences</p>
        </div>

        <div className="flex gap-5 flex-col md:flex-row">
          {/* Sidebar */}
          <div className="md:w-48 shrink-0">
            <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
              {TABS.map((t) => (
                <button
                  key={t.val}
                  onClick={() => setTab(t.val)}
                  className={cn(
                    "flex items-center gap-2.5 w-full px-4 py-3 text-left text-xs font-medium transition-all border-b border-border/30 last:border-0",
                    tab === t.val
                      ? "bg-primary/8 text-primary font-bold"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {tab === "profile" && (
              <div className="bg-card border border-border rounded-2xl sh-card p-5 space-y-4">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl grad-primary flex items-center justify-center text-white text-xl font-black relative group">
                    B
                    <button className="absolute inset-0 bg-black/30 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-5 h-5 text-white" />
                    </button>
                  </div>
                  <div>
                    <p className="font-bold text-sm">{businessName}</p>
                    <p className="text-xs text-muted-foreground">Business Account</p>
                  </div>
                </div>

                {/* Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Business Name</label>
                    <div className="relative mt-1">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Email</label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Phone</label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Location</label>
                    <div className="relative mt-1">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input type="text" value={location} onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">About</label>
                  <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
                    className="w-full mt-1 px-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary outline-none resize-none" />
                </div>
                <button onClick={handleSave}
                  className="flex items-center gap-1.5 grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all">
                  <Save className="w-4 h-4" />Save Changes
                </button>
              </div>
            )}

            {tab === "notifications" && (
              <div className="bg-card border border-border rounded-2xl sh-card p-5 space-y-4">
                <h3 className="font-bold text-sm mb-2">Notification Preferences</h3>
                {[
                  { label: "Campaign Requests", desc: "When creators respond to proposals", val: notifRequests, set: setNotifRequests },
                  { label: "Messages", desc: "New chat messages from creators", val: notifMessages, set: setNotifMessages },
                  { label: "Payments", desc: "Payment confirmations and escrow releases", val: notifPayments, set: setNotifPayments },
                  { label: "Email Digest", desc: "Weekly summary via email", val: notifEmail, set: setNotifEmail },
                ].map(({ label, desc, val, set }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="text-xs font-bold">{label}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{desc}</p>
                    </div>
                    <button onClick={() => set(!val)}
                      className={cn("w-10 h-6 rounded-full transition-colors flex items-center px-0.5",
                        val ? "bg-primary" : "bg-muted")}>
                      <span className={cn("w-5 h-5 bg-white rounded-full shadow transition-transform",
                        val ? "translate-x-4" : "translate-x-0")} />
                    </button>
                  </div>
                ))}
                <button onClick={handleSave}
                  className="flex items-center gap-1.5 grad-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all">
                  <Save className="w-4 h-4" />Save Preferences
                </button>
              </div>
            )}

            {tab === "billing" && (
              <div className="bg-card border border-border rounded-2xl sh-card p-5 space-y-4">
                <h3 className="font-bold text-sm mb-2">Billing Information</h3>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold">Visa ending in 4242</p>
                    <p className="text-[10px] text-muted-foreground">Expires 12/2027</p>
                  </div>
                  <button className="text-[11px] font-semibold text-primary hover:underline">Change</button>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold">Current Plan</p>
                    <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Pro</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">₹2,999/month · Unlimited campaigns · Priority support</p>
                </div>
              </div>
            )}

            {tab === "preferences" && (
              <div className="bg-card border border-border rounded-2xl sh-card p-5 space-y-4">
                <h3 className="font-bold text-sm mb-2">App Preferences</h3>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="text-xs font-bold">Theme</p>
                    <p className="text-[10px] text-muted-foreground">Switch between light and dark mode</p>
                  </div>
                  <ThemeToggle />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="text-xs font-bold">Language</p>
                    <p className="text-[10px] text-muted-foreground">Display language</p>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">English (IN)</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-xs font-bold">Currency</p>
                    <p className="text-[10px] text-muted-foreground">Default currency for payments</p>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">₹ INR</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
