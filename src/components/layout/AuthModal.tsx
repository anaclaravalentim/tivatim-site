"use client";

import { useEffect, useState } from "react";
import { X, Loader2, AlertCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { formatCnpj, fetchCompanyByCnpj, type CompanyData } from "@/lib/cnpj";

type Tab = "login" | "cadastro";
type AccountType = "pf" | "pj";

const emptyCompanyForm: CompanyData = {
  razaoSocial: "",
  nomeFantasia: "",
  cep: "",
  logradouro: "",
  numero: "",
  bairro: "",
  municipio: "",
  uf: "",
};

const inputClass =
  "h-11 rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20";

export function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, login } = useStore();
  const [tab, setTab] = useState<Tab>("login");
  const [accountType, setAccountType] = useState<AccountType>("pf");

  const [cnpj, setCnpj] = useState("");
  const [companyForm, setCompanyForm] = useState<CompanyData>(emptyCompanyForm);
  const [isLookingUpCnpj, setIsLookingUpCnpj] = useState(false);
  const [cnpjError, setCnpjError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 14);
    setCnpj(formatCnpj(digits));
    setCompanyForm(emptyCompanyForm);
    setCnpjError(null);

    if (digits.length === 14) {
      lookupCnpj(digits);
    }
  };

  const lookupCnpj = async (digits: string) => {
    setIsLookingUpCnpj(true);
    setCnpjError(null);
    try {
      const data = await fetchCompanyByCnpj(digits);
      setCompanyForm(data);
    } catch {
      setCnpjError("Não foi possível encontrar os dados deste CNPJ. Verifique o número informado.");
    } finally {
      setIsLookingUpCnpj(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
  };

  const isPjIncomplete =
    tab === "cadastro" &&
    accountType === "pj" &&
    (cnpj.replace(/\D/g, "").length !== 14 || !companyForm.razaoSocial);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 p-4"
      onClick={closeAuthModal}
    >
      <div
        className={cn(
          "relative max-h-[90vh] w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8",
          tab === "cadastro" && accountType === "pj" ? "max-w-lg" : "max-w-md"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={18} />
        </button>

        <div className="flex justify-center">
          <Logo variant="dark" />
        </div>

        <div className="mt-6 flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={cn(
              "flex-1 rounded-lg py-2 text-sm font-semibold transition-colors",
              tab === "login"
                ? "bg-white text-brand-primary shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => setTab("cadastro")}
            className={cn(
              "flex-1 rounded-lg py-2 text-sm font-semibold transition-colors",
              tab === "cadastro"
                ? "bg-white text-brand-primary shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            Criar conta
          </button>
        </div>

        {tab === "login" ? (
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor="login-email">
                E-mail
              </label>
              <input
                id="login-email"
                type="email"
                required
                placeholder="voce@email.com"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor="login-password">
                Senha
              </label>
              <input
                id="login-password"
                type="password"
                required
                placeholder="••••••••"
                className={inputClass}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-brand-accent focus:ring-brand-accent/40"
                />
                Lembrar-me
              </label>
              <a href="#" className="font-medium text-brand-accent hover:underline">
                Esqueci minha senha
              </a>
            </div>

            <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
              Entrar
            </Button>

            <p className="text-center text-sm text-slate-500">
              Não tem uma conta?{" "}
              <button
                type="button"
                onClick={() => setTab("cadastro")}
                className="font-semibold text-brand-accent hover:underline"
              >
                Criar conta
              </button>
            </p>
          </form>
        ) : (
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex rounded-xl bg-slate-100 p-1 text-sm">
              <button
                type="button"
                onClick={() => setAccountType("pf")}
                className={cn(
                  "flex-1 rounded-lg py-1.5 font-semibold transition-colors",
                  accountType === "pf"
                    ? "bg-white text-brand-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                Pessoa Física
              </button>
              <button
                type="button"
                onClick={() => setAccountType("pj")}
                className={cn(
                  "flex-1 rounded-lg py-1.5 font-semibold transition-colors",
                  accountType === "pj"
                    ? "bg-white text-brand-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                Empresa (CNPJ)
              </button>
            </div>

            {accountType === "pj" && (
              <div className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground" htmlFor="signup-cnpj">
                    CNPJ
                  </label>
                  <input
                    id="signup-cnpj"
                    type="text"
                    inputMode="numeric"
                    required
                    placeholder="00.000.000/0000-00"
                    value={cnpj}
                    onChange={handleCnpjChange}
                    maxLength={18}
                    className={inputClass}
                  />
                  {isLookingUpCnpj && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-brand-accent">
                      <Loader2 size={13} className="animate-spin" />
                      Buscando dados da empresa...
                    </p>
                  )}
                  {cnpjError && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-red-500">
                      <AlertCircle size={13} />
                      {cnpjError}
                    </p>
                  )}
                </div>

                {companyForm.razaoSocial && (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-foreground" htmlFor="signup-razao">
                        Razão Social
                      </label>
                      <input
                        id="signup-razao"
                        type="text"
                        value={companyForm.razaoSocial}
                        onChange={(e) =>
                          setCompanyForm((f) => ({ ...f, razaoSocial: e.target.value }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-sm font-medium text-foreground"
                        htmlFor="signup-fantasia"
                      >
                        Nome Fantasia
                      </label>
                      <input
                        id="signup-fantasia"
                        type="text"
                        value={companyForm.nomeFantasia}
                        onChange={(e) =>
                          setCompanyForm((f) => ({ ...f, nomeFantasia: e.target.value }))
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-foreground" htmlFor="signup-cep">
                          CEP
                        </label>
                        <input
                          id="signup-cep"
                          type="text"
                          value={companyForm.cep}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, cep: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-foreground" htmlFor="signup-uf">
                          UF
                        </label>
                        <input
                          id="signup-uf"
                          type="text"
                          value={companyForm.uf}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, uf: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2 flex flex-col gap-1.5">
                        <label
                          className="text-sm font-medium text-foreground"
                          htmlFor="signup-logradouro"
                        >
                          Endereço
                        </label>
                        <input
                          id="signup-logradouro"
                          type="text"
                          value={companyForm.logradouro}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, logradouro: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="text-sm font-medium text-foreground"
                          htmlFor="signup-numero"
                        >
                          Número
                        </label>
                        <input
                          id="signup-numero"
                          type="text"
                          value={companyForm.numero}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, numero: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="text-sm font-medium text-foreground"
                          htmlFor="signup-bairro"
                        >
                          Bairro
                        </label>
                        <input
                          id="signup-bairro"
                          type="text"
                          value={companyForm.bairro}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, bairro: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="text-sm font-medium text-foreground"
                          htmlFor="signup-cidade"
                        >
                          Cidade
                        </label>
                        <input
                          id="signup-cidade"
                          type="text"
                          value={companyForm.municipio}
                          onChange={(e) =>
                            setCompanyForm((f) => ({ ...f, municipio: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor="signup-name">
                {accountType === "pj" ? "Nome do responsável" : "Nome completo"}
              </label>
              <input
                id="signup-name"
                type="text"
                required
                placeholder={accountType === "pj" ? "Nome do responsável" : "Seu nome"}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor="signup-email">
                E-mail
              </label>
              <input
                id="signup-email"
                type="email"
                required
                placeholder="voce@email.com"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor="signup-password">
                Senha
              </label>
              <input
                id="signup-password"
                type="password"
                required
                placeholder="••••••••"
                className={inputClass}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="mt-2 w-full"
              disabled={isPjIncomplete}
            >
              Criar conta
            </Button>
            {isPjIncomplete && (
              <p className="-mt-2 text-center text-xs text-slate-400">
                Informe um CNPJ válido para continuar o cadastro empresarial.
              </p>
            )}

            <p className="text-center text-sm text-slate-500">
              Já tem uma conta?{" "}
              <button
                type="button"
                onClick={() => setTab("login")}
                className="font-semibold text-brand-accent hover:underline"
              >
                Entrar
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
