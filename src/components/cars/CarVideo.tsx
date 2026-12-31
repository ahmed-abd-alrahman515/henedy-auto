"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { Video } from "@/data/types";
import { VideoModal } from "@/components/ui/VideoModal";

/** The car's own video as a poster that opens the player. */
export function CarVideo({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`تشغيل فيديو ${video.title}`}
        className="theme-dark group relative block w-full overflow-hidden rounded-3xl bg-coal text-start"
        style={{ aspectRatio: video.aspect }}
      >
        <Image src={video.poster} alt="" fill sizes="(min-width: 1024px) 34vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-6">
          <span className="font-display text-lg font-bold">{video.title}</span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold-grad text-on-gold shadow-[0_10px_30px_rgb(201_154_68/0.35)] transition-transform duration-300 group-hover:scale-105">
            <Play size={22} className="translate-x-px" fill="currentColor" aria-hidden />
          </span>
        </span>
      </button>
      {open && <VideoModal videos={[video]} index={0} onIndex={() => {}} onClose={() => setOpen(false)} />}
    </>
  );
}
