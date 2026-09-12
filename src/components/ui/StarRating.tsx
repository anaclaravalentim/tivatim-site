import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  reviews,
}: {
  rating: number;
  reviews?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(rating);
          return (
            <Star
              key={i}
              size={14}
              className={cn(
                filled ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"
              )}
            />
          );
        })}
      </div>
      <span className="text-xs font-medium text-slate-500">
        {rating.toFixed(1)}
        {typeof reviews === "number" && ` (${reviews})`}
      </span>
    </div>
  );
}
