import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const badgeConfig: Record<
  NonNullable<Product["badge"]>,
  { label: string; className: string }
> = {
  destaque: { label: "Destaque", className: "bg-amber-500 text-white" },
  "pronta-entrega": {
    label: "Pronta entrega",
    className: "bg-emerald-500 text-white",
  },
  novo: { label: "Novo", className: "bg-brand-accent text-white" },
};

export function ProductBadge({ type }: { type: Product["badge"] }) {
  if (!type) return null;
  const config = badgeConfig[type];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2 py-1 text-xs font-bold shadow-sm",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
