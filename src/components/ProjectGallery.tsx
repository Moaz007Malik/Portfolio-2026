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
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center">
        <span className="text-6xl font-bold text-lime-400/20">—</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
        <Image
          src={current}
          alt={`${title} screenshot ${active + 1}`}
          fill
          className="object-cover object-top"
          placeholder={active === 0 && blurDataURL ? "blur" : "empty"}
          blurDataURL={active === 0 ? blurDataURL : undefined}
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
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
              className={`relative shrink-0 w-24 h-16 rounded-lg overflow-hidden border transition-colors ${
                index === active
                  ? "border-lime-400"
                  : "border-zinc-800 hover:border-zinc-500"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover object-top"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
