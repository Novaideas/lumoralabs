"use client";

import { useState } from "react";
import Image from "next/image";

interface PropertyGalleryProps {
  images: { src: string; alt: string }[];
}

export function PropertyGallery({ images }: PropertyGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-haven-border bg-haven-stone">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={`relative w-28 aspect-[16/10] overflow-hidden border-2 transition-colors cursor-pointer ${
                i === active ? "border-haven-gold" : "border-haven-border opacity-70 hover:opacity-100"
              }`}
              aria-label={`View gallery image ${i + 1}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
