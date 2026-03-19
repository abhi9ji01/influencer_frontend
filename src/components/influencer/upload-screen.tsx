"use client";

import {
  Upload, CheckCircle2, Clock, AlertCircle, Star,
  FileImage, Film, Image,
} from "lucide-react";
import { useStore } from "@/store";
import { CREATORS } from "@/lib/data";
import { cn } from "@/lib/utils";

const DEL_ICONS = { reel: "🎬", story: "📸", post: "🖼️" };

const STATUS_META: Record<string, { label: string; tw: string }> = {
  pending:   { label: "Pending",        tw: "bg-muted text-muted-foreground" },
  uploaded:  { label: "Uploaded",       tw: "bg-blue-100 text-blue-700" },
  approved:  { label: "Approved",       tw: "bg-emerald-100 text-emerald-700" },
  revision:  { label: "Needs Revision", tw: "bg-orange-100 text-orange-700" },
  completed: { label: "Completed",      tw: "bg-emerald-100 text-emerald-700" },
};

export function UploadScreen() {
  const { deliverables, activeCreatorId, uploadDeliverable, campaigns } = useStore();
  const myDels = deliverables.filter((d) => d.creatorId === activeCreatorId);

  // Group by campaign
  const grouped = myDels.reduce((acc, del) => {
    const key = del.campaignId;
    if (!acc[key]) acc[key] = [];
    acc[key].push(del);
    return acc;
  }, {} as Record<string, typeof myDels>);

  const activeDels = myDels.filter((d) => d.status !== "completed");
  const completedDels = myDels.filter((d) => d.status === "completed");

  if (myDels.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center px-5">
        <Upload className="w-12 h-12 text-muted-foreground/20 mb-4" />
        <h2 className="font-black text-xl tracking-tight-2 mb-2">No deliverables yet</h2>
        <p className="text-sm text-muted-foreground mb-6">Once a campaign is confirmed & paid, your deliverables will appear here for upload.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto px-5 py-6 space-y-6">
        {/* Header */}
        <div className="anim-fade">
          <div className="flex items-center gap-2 mb-1">
            <Upload className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Content Management</span>
          </div>
          <h1 className="text-2xl font-black tracking-tightest mb-1">Upload Content</h1>
          <p className="text-sm text-muted-foreground">
            {activeDels.length} active · {completedDels.length} completed
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total",    val: myDels.length,                                           color: "text-foreground" },
            { label: "Pending",  val: myDels.filter((d) => d.status === "pending").length,    color: "text-muted-foreground" },
            { label: "Uploaded", val: myDels.filter((d) => d.status === "uploaded").length,   color: "text-blue-600" },
            { label: "Approved", val: myDels.filter((d) => d.status === "approved" || d.status === "completed").length, color: "text-emerald-600" },
          ].map(({ label, val, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-3 sh-card text-center">
              <p className={cn("text-2xl font-black tracking-tightest", color)}>{val}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Active Deliverables */}
        {Object.entries(grouped).map(([campId, dels]) => {
          const camp = campaigns.find((c) => c.id === campId);
          return (
            <div key={campId} className="bg-card border border-border rounded-2xl sh-card overflow-hidden">
              <div className="px-5 py-3 border-b border-border bg-muted/30">
                <h3 className="font-bold text-sm">{camp?.name || `Campaign #${campId.replace("camp-", "")}`}</h3>
                <p className="text-[11px] text-muted-foreground">{dels.length} deliverables</p>
              </div>
              <div className="p-3 space-y-2">
                {dels.map((del) => {
                  const deadline = new Date(del.deadline);
                  const isOverdue = deadline < new Date() && del.status === "pending";

                  return (
                    <div key={del.id} className="flex items-center gap-4 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                      {/* Type icon */}
                      <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-lg shrink-0">
                        {DEL_ICONS[del.type]}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-sm capitalize">{del.type}</p>
                          <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", STATUS_META[del.status].tw)}>
                            {STATUS_META[del.status].label}
                          </span>
                        </div>
                        <div className={cn("flex items-center gap-1 text-[11px] mt-0.5", isOverdue ? "text-destructive" : "text-muted-foreground")}>
                          <Clock className="w-3 h-3" />
                          Due {deadline.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          {isOverdue && " (overdue!)"}
                        </div>
                        {del.revisionNotes && (
                          <div className="flex items-start gap-1.5 mt-1.5 p-2 bg-orange-50 border border-orange-200 rounded-lg">
                            <AlertCircle className="w-3 h-3 text-orange-600 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-orange-700">{del.revisionNotes}</p>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 shrink-0">
                        {del.status === "pending" && (
                          <button
                            onClick={() => uploadDeliverable(del.id, `https://content.localfluence.com/${del.id}`)}
                            className="flex items-center gap-1.5 text-[11px] font-bold px-4 py-2 rounded-xl grad-primary text-white hover:opacity-90 transition-all"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Upload Content
                          </button>
                        )}
                        {del.status === "uploaded" && (
                          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 px-3 py-2">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Awaiting Review
                          </span>
                        )}
                        {del.status === "revision" && (
                          <button
                            onClick={() => uploadDeliverable(del.id, `https://content.localfluence.com/${del.id}-v2`)}
                            className="flex items-center gap-1.5 text-[11px] font-bold px-4 py-2 rounded-xl border border-orange-300 text-orange-600 hover:bg-orange-50 transition-all"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Re-upload
                          </button>
                        )}
                        {(del.status === "approved" || del.status === "completed") && (
                          <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 px-3 py-2">
                            <Star className="w-3.5 h-3.5" />
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
