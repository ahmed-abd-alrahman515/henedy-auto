"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Embla wrapper for RTL pages. Returns [viewportRef, state]; state is read
 * from Embla through useSyncExternalStore so it stays in sync without effects.
 */
export function useCarousel(options: EmblaOptionsType = {}) {
  const [viewportRef, api] = useEmblaCarousel({
    direction: "rtl",
    align: "start",
    containScroll: "trimSnaps",
    ...options,
  });
  const start = options.startIndex ?? 0;

  const subscribe = useCallback(
    (cb: () => void) => {
      if (!api) return () => {};
      api.on("select", cb).on("reInit", cb).on("resize", cb);
      return () => {
        api.off("select", cb).off("reInit", cb).off("resize", cb);
      };
    },
    [api],
  );

  const selected = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? start, () => start);
  const count = useSyncExternalStore(subscribe, () => api?.scrollSnapList().length ?? 0, () => 0);
  const canPrev = useSyncExternalStore(subscribe, () => api?.canScrollPrev() ?? false, () => false);
  const canNext = useSyncExternalStore(subscribe, () => api?.canScrollNext() ?? false, () => false);

  const state = useMemo(
    () => ({
      api,
      selected,
      count,
      canPrev,
      canNext,
      prev: () => api?.scrollPrev(),
      next: () => api?.scrollNext(),
      to: (i: number) => api?.scrollTo(i),
    }),
    [api, selected, count, canPrev, canNext],
  );

  return [viewportRef, state] as const;
}
