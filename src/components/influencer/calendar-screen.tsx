"use client";

import { Calendar, Clock, CheckCircle2, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import { useState } from "react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarScreen() {
  const { deliverables, activeCreatorId } = useStore();
  const myDels = deliverables.filter((d) => d.creatorId === activeCreatorId);
  const [date, setDate] = useState(new Date());

  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setDate(new Date(year, month - 1, 1));
  const nextMonth = () => setDate(new Date(year, month + 1, 1));

  // Map deliverable deadlines to days
  const deadlineMap = new Map<number, typeof myDels>();
  myDels.forEach((del) => {
    const d = new Date(del.deadline);
    if (d.getMonth() === month && d.getFullYear() === year) {
      const day = d.getDate();
      if (!deadlineMap.has(day)) deadlineMap.set(day, []);
      deadlineMap.get(day)!.push(del);
    }
  });

  // Add some mock deadlines if empty
  const mockDeadlines = myDels.length === 0 ? new Map<number, { type: string; status: string }[]>([
    [5, [{ type: "reel", status: "pending" }]],
    [12, [{ type: "story", status: "uploaded" }]],
    [18, [{ type: "reel", status: "pending" }, { type: "post", status: "revision" }]],
    [25, [{ type: "reel", status: "completed" }]],
  ]) : null;

  const today = new Date();

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-5">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Schedule</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest">Content Calendar</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Track your deliverable deadlines</p>
        </div>

        {/* Calendar */}
        <div className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
          {/* Month nav */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <button onClick={prevMonth} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h3 className="font-black text-sm">{MONTHS[month]} {year}</h3>
            <button onClick={nextMonth} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-border">
            {DAYS.map((d) => (
              <div key={d} className="py-2 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7">
            {/* Empty cells for first day offset */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="h-20 border-b border-r border-border/30 bg-muted/20" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
              const dels = deadlineMap.get(day) || [];
              const mocks = mockDeadlines?.get(day) || [];
              const hasDels = dels.length > 0 || mocks.length > 0;

              return (
                <div key={day} className={cn(
                  "h-20 border-b border-r border-border/30 p-1 relative transition-colors",
                  isToday && "bg-primary/5",
                  hasDels && "hover:bg-muted/40"
                )}>
                  <span className={cn(
                    "text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full",
                    isToday ? "bg-primary text-white" : "text-muted-foreground"
                  )}>
                    {day}
                  </span>
                  <div className="mt-0.5 space-y-0.5">
                    {dels.slice(0, 2).map((del, di) => (
                      <div key={di} className={cn("text-[8px] font-bold px-1 py-0.5 rounded truncate",
                        del.status === "pending" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400" :
                        del.status === "uploaded" ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400" :
                        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                      )}>
                        {del.type === "reel" ? "🎬" : "📸"} {del.type}
                      </div>
                    ))}
                    {mocks.slice(0, 2).map((m, mi) => (
                      <div key={mi} className={cn("text-[8px] font-bold px-1 py-0.5 rounded truncate",
                        m.status === "pending" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400" :
                        m.status === "uploaded" ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400" :
                        m.status === "revision" ? "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400" :
                        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                      )}>
                        {m.type === "reel" ? "🎬" : "📸"} {m.type}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 flex-wrap">
          {[
            { label: "Pending", tw: "bg-amber-100 dark:bg-amber-500/15" },
            { label: "Uploaded", tw: "bg-blue-100 dark:bg-blue-500/15" },
            { label: "Revision", tw: "bg-orange-100 dark:bg-orange-500/15" },
            { label: "Completed", tw: "bg-emerald-100 dark:bg-emerald-500/15" },
          ].map(({ label, tw }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className={cn("w-3 h-3 rounded", tw)} />
              <span className="text-[10px] text-muted-foreground font-semibold">{label}</span>
            </div>
          ))}
        </div>

        {/* Upcoming deadlines list */}
        <div className="bg-card border border-border rounded-2xl sh-card p-5">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Upcoming Deadlines
          </h3>
          <div className="space-y-2">
            {(myDels.length > 0 ? myDels.filter((d) => d.status !== "completed").slice(0, 5) : []).map((del) => {
              const dd = new Date(del.deadline);
              const daysLeft = Math.ceil((dd.getTime() - Date.now()) / 86400000);
              const isOverdue = daysLeft < 0;
              return (
                <div key={del.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                  <span className="text-lg">{del.type === "reel" ? "🎬" : "📸"}</span>
                  <div className="flex-1">
                    <p className="text-xs font-bold capitalize">{del.type}</p>
                    <p className={cn("text-[10px]", isOverdue ? "text-destructive font-bold" : "text-muted-foreground")}>
                      {isOverdue ? `Overdue by ${Math.abs(daysLeft)} days` : `Due in ${daysLeft} days`}
                    </p>
                  </div>
                  {isOverdue ? <AlertCircle className="w-4 h-4 text-destructive" /> : <CheckCircle2 className="w-4 h-4 text-muted-foreground" />}
                </div>
              );
            })}
            {myDels.length === 0 && (
              <div className="text-center py-6">
                <p className="text-xs text-muted-foreground">No upcoming deadlines. Accept a campaign request to get started!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
