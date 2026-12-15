"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { isOptimizableImage } from "@/lib/images";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100">
        <Image
          src={images[activeIndex]}
          alt={alt}
          fill
          unoptimized={!isOptimizableImage(images[activeIndex])}
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((src, index) => (
            <button
              key={src + index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver imagem ${index + 1}`}
              aria-current={index === activeIndex}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-2 transition-all sm:h-20 sm:w-20",
                index === activeIndex
                  ? "ring-brand-accent"
                  : "ring-transparent hover:ring-slate-200"
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                unoptimized={!isOptimizableImage(src)}
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
