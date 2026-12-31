"use client";

import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/types";

type Props = {
  videos: Video[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  footer?: (v: Video) => React.ReactNode;
};

/**
 * One video at a time. The <video> is keyed by id, so switching tears down the
 * previous element; closing pauses and unloads it.
 */
export function VideoModal({ videos, index, onIndex, onClose, footer }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // set when our own cleanup closes the dialog, so its close event is not taken as the user's
  const selfClose = useRef(false);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const v = videos[index];

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    // React removes the dialog before the browser can restore focus, so do it here
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (d.open) {
        selfClose.current = true;
        d.close();
      }
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    // the effect owns the source, so teardown (close / switch) can fully unload it
    el.src = v.src;
    el.play().catch(() => setPlaying(false));
    return () => {
      el.pause();
      el.removeAttribute("src");
      el.load();
    };
  }, [v.id, v.src]);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const go = (d: number) => onIndex((index + d + videos.length) % videos.length);

  return (
    <dialog
      ref={dialog}
      aria-label={`فيديو ${v.title}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // any native close (e.g. the Android back gesture) must also update state
      onClose={() => {
        if (selfClose.current) selfClose.current = false;
        else onClose();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowLeft") go(1);
        if (e.key === "ArrowRight") go(-1);
      }}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="theme-dark fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop-blur-sm"
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 px-3 py-4 sm:px-6">
        <div className="pointer-events-auto flex w-full max-w-[min(92vw,calc((100dvh-10rem)*var(--ar)))] items-center justify-between" style={{ "--ar": v.aspect } as React.CSSProperties}>
          <p className="font-display text-lg font-bold">{v.title}</p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="إغلاق الفيديو"
            className="grid size-12 place-items-center rounded-full bg-paper/10 transition-colors hover:bg-gold-grad hover:text-on-gold"
          >
            <X size={22} />
          </button>
        </div>

        <div className="pointer-events-auto relative flex w-full items-center justify-center gap-4">
          {videos.length > 1 && (
            <button type="button" onClick={() => go(-1)} aria-label="الفيديو السابق" className="hidden size-12 shrink-0 place-items-center rounded-full border border-paper/20 hover:border-gold hover:bg-gold-grad hover:text-on-gold sm:grid">
              <ChevronRight size={20} />
            </button>
          )}
          <div
            className="relative w-full max-w-[min(92vw,calc((100dvh-10rem)*var(--ar)))] overflow-hidden bg-coal"
            style={{ "--ar": v.aspect, aspectRatio: v.aspect } as React.CSSProperties}
          >
            <video
              key={v.id}
              ref={video}
              poster={v.poster}
              playsInline
              controls
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              preload="auto"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}
              className="absolute top-3 left-3 grid size-11 place-items-center rounded-full bg-ink/60 backdrop-blur-sm transition-colors hover:bg-gold-grad hover:text-on-gold"
            >
              {playing ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
            </button>
          </div>
          {videos.length > 1 && (
            <button type="button" onClick={() => go(1)} aria-label="الفيديو التالي" className="hidden size-12 shrink-0 place-items-center rounded-full border border-paper/20 hover:border-gold hover:bg-gold-grad hover:text-on-gold sm:grid">
              <ChevronLeft size={20} />
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          {videos.length > 1 && (
            <button type="button" onClick={() => go(-1)} aria-label="الفيديو السابق" className="grid size-11 place-items-center rounded-full border border-paper/20 sm:hidden">
              <ChevronRight size={18} />
            </button>
          )}
          {footer?.(v)}
          {videos.length > 1 && (
            <button type="button" onClick={() => go(1)} aria-label="الفيديو التالي" className="grid size-11 place-items-center rounded-full border border-paper/20 sm:hidden">
              <ChevronLeft size={18} />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
