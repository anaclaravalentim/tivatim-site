import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/** Folha em contorno; 8 folhas girando 45° formam a flor da marca. */
const LEAF_PATH = "M50 50 C 34 40, 34 18, 50 3 C 66 18, 66 40, 50 50 Z";

export function LogoMark({
  color = "#ffffff",
  size = 40,
  className,
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d={LEAF_PATH}
          transform={`rotate(${i * 45} 50 50) translate(9 0) rotate(-22 50 50)`}
        />
      ))}
    </svg>
  );
}

export function Logo({ variant = "light", className }: LogoProps) {
  const color = variant === "light" ? "#ffffff" : "var(--brand-primary)";
  const textColor = variant === "light" ? "text-white" : "text-brand-primary";

  return (
    <div className={cn("flex items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark color={color} size={42} className="h-9 w-9 sm:h-[42px] sm:w-[42px]" />
      <span
        className={cn("font-logo text-2xl font-bold sm:text-[1.9rem] leading-none tracking-tight lowercase", textColor)}
      >
        tivatim
      </span>
    </div>
  );
}
