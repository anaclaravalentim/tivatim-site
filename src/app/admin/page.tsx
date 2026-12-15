import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!adminConfigured()) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-brand-primary">Área administrativa</h1>
        <p className="mt-3 text-slate-600">
          Defina ADMIN_PASSWORD e SESSION_SECRET nas variáveis de ambiente para ativar.
        </p>
      </main>
    );
  }
  if (await isAdmin()) redirect("/admin/produtos");
  return (
    <main className="px-4 py-20">
      <LoginForm />
    </main>
  );
}
