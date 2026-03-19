"use client";

import { useState } from "react";
import { Star, X, Send, ThumbsUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Props {
  creatorName: string;
  creatorInitials: string;
  creatorColor: string;
  onClose: () => void;
}

export function RatingModal({ creatorName, creatorInitials, creatorColor, onClose }: Props) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const TAG_OPTIONS = ["Professional", "On Time", "Creative", "Great Communication", "High Quality", "Responsive"];

  const toggleTag = (tag: string) =>
    setTags((t) => t.includes(tag) ? t.filter((x) => x !== tag) : [...t, tag]);

  const handleSubmit = () => {
    if (rating === 0) return;
    toast.success(`Review submitted for ${creatorName}!`, {
      description: `${rating} stars · ${review.slice(0, 30)}${review.length > 30 ? "..." : ""}`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl sh-float w-full max-w-md overflow-hidden anim-scale">
        <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="p-6">
          <div className="flex flex-col items-center text-center mb-5">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-black mb-3"
              style={{ backgroundColor: creatorColor }}>
              {creatorInitials}
            </div>
            <h2 className="font-black text-lg tracking-tightest">Rate {creatorName}</h2>
            <p className="text-xs text-muted-foreground mt-1">Share your experience with this creator</p>
          </div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-1.5 mb-5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(n)}
                className="transition-transform hover:scale-110"
              >
                <Star className={cn(
                  "w-8 h-8 transition-colors",
                  (hover || rating) >= n ? "text-amber-400 fill-amber-400" : "text-border"
                )} />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-center text-xs font-semibold text-muted-foreground mb-4">
              {rating === 1 && "Poor 😟"}
              {rating === 2 && "Below Average 🤔"}
              {rating === 3 && "Average 👌"}
              {rating === 4 && "Good 😊"}
              {rating === 5 && "Excellent! 🌟"}
            </p>
          )}

          {/* Quick tags */}
          <div className="mb-4">
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-2">Quick Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {TAG_OPTIONS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all",
                    tags.includes(tag)
                      ? "border-primary bg-primary/8 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Review text */}
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={3}
            placeholder="Write your review (optional)..."
            className="w-full px-3 py-2.5 text-sm bg-muted rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none resize-none transition-all mb-4"
          />

          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className={cn(
              "w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl text-sm transition-all",
              rating > 0
                ? "grad-primary text-white hover:opacity-90 active:scale-[0.99]"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            <Send className="w-4 h-4" />
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}
