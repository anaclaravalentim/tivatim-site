import Image from "next/image";
import { cn } from "@/lib/utils";
import { isOptimizableImage } from "@/lib/images";

export function ProductImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 50vw, 25vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-slate-100", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized={!isOptimizableImage(src)}
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}
