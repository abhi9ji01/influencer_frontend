"use client";

import { Zap, ArrowRight, Building2, Sparkles, Users, TrendingUp, Shield, Star } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 h-14 bg-card/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-center h-full px-5 max-w-screen-xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl grad-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-black text-lg tracking-tightest">
              local<span className="text-grad">fluence</span>
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 py-16">
        {/* Floating badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/8 border border-primary/15 rounded-full mb-6 anim-fade">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-bold text-primary">The #1 Platform for Local Influencer Marketing</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-black text-center tracking-tightest leading-[1.1] max-w-3xl anim-up">
          Connect. Collaborate.{" "}
          <span className="text-grad">Grow Local.</span>
        </h1>

        <p className="text-base md:text-lg text-muted-foreground text-center mt-4 max-w-xl leading-relaxed anim-up d2">
          Run end-to-end influencer campaigns — from discovery to delivery, with built-in
          escrow payments and real-time tracking.
        </p>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12 max-w-2xl w-full anim-up d3">
          {/* Business Card */}
          <Link href="/onboarding/business" className="group relative">
            <div className="relative overflow-hidden bg-card border-2 border-border hover:border-primary/40 rounded-2xl sh-card hover:sh-hover transition-all p-7 h-full">
              {/* Decorative gradient blob */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl grad-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Building2 className="w-5 h-5 text-white" />
                </div>

                <h2 className="text-xl font-black tracking-tightest mb-1.5">I'm a Business</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Find local creators, build campaigns, send proposals, manage payments — all in one place.
                </p>

                <div className="space-y-2 mb-6">
                  {["Discover & filter creators by niche", "Campaign builder with AI matching", "Escrow-secured payments"].map((feat) => (
                    <div key={feat} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <Star className="w-2.5 h-2.5 text-primary" />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                  Start as Business
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>

          {/* Creator Card */}
          <Link href="/onboarding/influencer" className="group relative">
            <div className="relative overflow-hidden bg-card border-2 border-border hover:border-accent/40 rounded-2xl sh-card hover:sh-hover transition-all p-7 h-full">
              {/* Decorative gradient blob */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5 text-white" />
                </div>

                <h2 className="text-xl font-black tracking-tightest mb-1.5">I'm a Creator</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Accept brand deals, manage deliverables, track earnings, and grow your influence.
                </p>

                <div className="space-y-2 mb-6">
                  {["Receive & negotiate brand requests", "Upload content with deadline tracking", "Real-time analytics & earnings"].map((feat) => (
                    <div key={feat} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-accent/10 flex items-center justify-center">
                        <Star className="w-2.5 h-2.5 text-accent" />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-accent group-hover:gap-3 transition-all">
                  Start as Creator
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Trust bar */}
        <div className="flex items-center gap-6 mt-10 anim-up d4">
          {[
            { icon: <Shield className="w-4 h-4" />, text: "Escrow Protected" },
            { icon: <TrendingUp className="w-4 h-4" />, text: "10k+ Campaigns" },
            { icon: <Users className="w-4 h-4" />, text: "500+ Creators" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-1.5 text-muted-foreground">
              {icon}
              <span className="text-xs font-semibold">{text}</span>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 text-center">
        <p className="text-[11px] text-muted-foreground">
          © 2026 Localfluence. Built for local businesses & micro-influencers.
        </p>
      </footer>
    </div>
  );
}
