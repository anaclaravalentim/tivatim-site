import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** "light" = logo branco (fundos escuros/azuis); "dark" = logo azul (fundos claros). */
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className }: LogoProps) {
  return (
    <Image
      src={variant === "light" ? "/logo-branco.png" : "/logo-azul.png"}
      alt="Tivatim"
      width={640}
      height={204}
      priority
      className={cn("h-9 w-auto sm:h-11", className)}
    />
  );
}
