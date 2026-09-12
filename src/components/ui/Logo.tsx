import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

const PETAL_PATH =
  "M50 50 C 32 46, 27 26, 44 8 C 48 4, 52 4, 56 8 C 68 20, 66 38, 50 50 Z";

export function Logo({ variant = "light", className }: LogoProps) {
  const iconColor = variant === "light" ? "#ffffff" : "var(--brand-primary)";
  const textColor = variant === "light" ? "text-white" : "text-brand-primary";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <path
              key={i}
              d={PETAL_PATH}
              fill={iconColor}
              transform={`rotate(${i * 60} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="5.5" fill={iconColor} />
        </g>
      </svg>
      <span className={cn("text-2xl font-extrabold tracking-tight lowercase", textColor)}>
        tivatim
      </span>
    </div>
  );
}
