"use client";

import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  variant?: "text" | "circle" | "card" | "bar";
}

export function Skeleton({ className, variant = "text" }: Props) {
  const base = "animate-pulse bg-muted rounded-lg";

  switch (variant) {
    case "circle":
      return <div className={cn(base, "rounded-full", className)} />;
    case "card":
      return (
        <div className={cn("bg-card border border-border rounded-2xl p-5 space-y-3", className)}>
          <div className={cn(base, "h-4 w-2/3")} />
          <div className={cn(base, "h-3 w-full")} />
          <div className={cn(base, "h-3 w-4/5")} />
          <div className="flex gap-2 mt-2">
            <div className={cn(base, "h-8 w-20")} />
            <div className={cn(base, "h-8 w-20")} />
          </div>
        </div>
      );
    case "bar":
      return <div className={cn(base, "h-2 rounded-full", className)} />;
    default:
      return <div className={cn(base, className)} />;
  }
}

export function CardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
      <div className="h-16 bg-muted/50 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
          <div className="space-y-1.5 flex-1">
            <div className="h-3 w-28 bg-muted rounded animate-pulse" />
            <div className="h-2 w-20 bg-muted rounded animate-pulse" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="h-12 bg-muted rounded-lg animate-pulse" />
          <div className="h-12 bg-muted rounded-lg animate-pulse" />
          <div className="h-12 bg-muted rounded-lg animate-pulse" />
        </div>
        <div className="flex gap-2">
          <div className="h-8 flex-1 bg-muted rounded-lg animate-pulse" />
          <div className="h-8 flex-1 bg-muted rounded-lg animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function ScreenSkeleton() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto px-5 py-6 space-y-5">
        {/* Header */}
        <div className="space-y-2">
          <div className="h-3 w-32 bg-muted rounded animate-pulse" />
          <div className="h-7 w-48 bg-muted rounded-lg animate-pulse" />
          <div className="h-3 w-64 bg-muted rounded animate-pulse" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-4">
              <div className="w-8 h-8 bg-muted rounded-xl animate-pulse mb-2" />
              <div className="h-5 w-16 bg-muted rounded animate-pulse" />
              <div className="h-2 w-20 bg-muted rounded animate-pulse mt-2" />
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
