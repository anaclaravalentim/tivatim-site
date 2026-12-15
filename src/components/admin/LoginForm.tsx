"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { login, type AdminState } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(login, {});
  return (
    <form action={action} className="mx-auto grid max-w-sm gap-4 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-extrabold text-brand-primary">Área administrativa</h1>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Senha</label>
        <input id="password" name="password" type="password" required autoComplete="current-password"
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-accent" />
      </div>
      {state.error && <p role="alert" className="text-sm font-medium text-red-600">{state.error}</p>}
      <Button type="submit" variant="secondary" size="lg" disabled={pending}>Entrar</Button>
    </form>
  );
}
