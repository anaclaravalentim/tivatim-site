"use client";

import { useState } from "react";
import { Truck, Loader2 } from "lucide-react";
import { currency } from "@/lib/format";
import { cn } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 299;
const BASE_SHIPPING_COST = 24.9;

function formatCep(rawDigits: string) {
  const digits = rawDigits.replace(/\D/g, "").slice(0, 8);
  if (digits.length > 5) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return digits;
}

export function ShippingCalculator({ price }: { price: number }) {
  const [cep, setCep] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<{ days: number; fee: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCep(formatCep(e.target.value));
    setResult(null);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cep.replace(/\D/g, "");

    if (digits.length !== 8) {
      setError("Informe um CEP válido com 8 dígitos.");
      setResult(null);
      return;
    }

    setError(null);
    setIsCalculating(true);
    setResult(null);

    const digitSum = digits.split("").reduce((sum, d) => sum + Number(d), 0);
    const days = 2 + (digitSum % 6);
    const fee = price >= FREE_SHIPPING_THRESHOLD ? 0 : BASE_SHIPPING_COST;

    setTimeout(() => {
      setIsCalculating(false);
      setResult({ days, fee });
    }, 700);
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-surface p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Truck size={16} className="text-brand-primary" />
        Calcular frete e prazo de entrega
      </p>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          value={cep}
          onChange={handleChange}
          placeholder="00000-000"
          maxLength={9}
          className="h-11 w-full max-w-[160px] rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        />
        <button
          type="submit"
          disabled={isCalculating}
          className={cn(
            "flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark disabled:opacity-70"
          )}
        >
          {isCalculating ? <Loader2 size={15} className="animate-spin" /> : null}
          Calcular
        </button>
      </form>

      {error && <p className="mt-2 text-xs font-medium text-red-500">{error}</p>}

      {result && (
        <div className="mt-3 rounded-xl bg-white p-3 text-sm ring-1 ring-slate-100">
          <p className="font-semibold text-foreground">
            Entrega em até {result.days} dias úteis
          </p>
          <p className="text-slate-500">
            Frete:{" "}
            <span className="font-semibold text-brand-primary">
              {result.fee === 0 ? "Grátis" : currency.format(result.fee)}
            </span>
          </p>
        </div>
      )}

      <a
        href="https://buscacepinter.correios.com.br/app/endereco/index.php"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-xs font-medium text-brand-accent hover:underline"
      >
        Não sei meu CEP
      </a>
    </div>
  );
}
