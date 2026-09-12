"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/lib/reviews";

type Tab = "descricao" | "especificacoes" | "avaliacoes";

interface ProductTabsProps {
  description: string;
  specs: { label: string; value: string }[];
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export function ProductTabs({
  description,
  specs,
  reviews,
  rating,
  reviewCount,
}: ProductTabsProps) {
  const [tab, setTab] = useState<Tab>("descricao");

  const tabs: { key: Tab; label: string }[] = [
    { key: "descricao", label: "Descrição" },
    { key: "especificacoes", label: "Especificações Técnicas" },
    { key: "avaliacoes", label: `Avaliações (${reviewCount})` },
  ];

  return (
    <div className="mt-12">
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              tab === t.key
                ? "border-brand-accent text-brand-primary"
                : "border-transparent text-slate-500 hover:text-slate-700"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="py-6">
        {tab === "descricao" && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>
        )}

        {tab === "especificacoes" && (
          <dl className="grid max-w-3xl grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 border-b border-slate-100 py-2 text-sm"
              >
                <dt className="text-slate-500">{spec.label}</dt>
                <dd className="text-right font-semibold text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "avaliacoes" && (
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 rounded-2xl bg-surface p-4">
              <span className="text-3xl font-extrabold text-foreground">
                {rating.toFixed(1)}
              </span>
              <div>
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={cn(
                        i + 1 <= Math.round(rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-slate-200 text-slate-200"
                      )}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  Baseado em {reviewCount} avaliações
                </p>
              </div>
            </div>

            <ul className="flex flex-col gap-5">
              {reviews.map((review, i) => (
                <li key={i} className="border-b border-slate-100 pb-5 last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-foreground">{review.author}</p>
                    <span className="text-xs text-slate-400">{review.date}</span>
                  </div>
                  <div className="mt-1 flex items-center">
                    {Array.from({ length: 5 }).map((_, i2) => (
                      <Star
                        key={i2}
                        size={13}
                        className={cn(
                          i2 + 1 <= review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        )}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
