"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  title: string;
  images: string[];
  blurDataURL?: string;
}

export default function ProjectGallery({ title, images, blurDataURL }: Props) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) {
    return (
      <div className="relative flex aspect-video items-center justify-center bg-foreground/[0.05]">
        <span className="display text-[8rem] text-foreground/15">—</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-video overflow-hidden bg-foreground/[0.05]">
        <Image
          key={current}
          src={current}
          alt={`${title} screenshot ${active + 1}`}
          fill
          className="animate-[gallery-in_0.9s_cubic-bezier(0.16,1,0.3,1)] object-cover object-top"
          placeholder={active === 0 && blurDataURL ? "blur" : "empty"}
          blurDataURL={active === 0 ? blurDataURL : undefined}
          priority
          sizes="100vw"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${title}`}
              aria-current={index === active}
              className={`relative h-16 w-24 shrink-0 overflow-hidden transition-[opacity,filter] duration-500 ${
                index === active ? "opacity-100" : "opacity-50 grayscale hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover object-top" sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
