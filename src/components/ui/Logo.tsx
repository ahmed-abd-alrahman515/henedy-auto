import Image from "next/image";
import { media, site } from "@/config/site";

export function Logo({ size = 44, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {/* the brand guide's two versions: white + gold on dark, black + gold on light */}
      <Image
        src={media.logo}
        alt=""
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        className="on-dark shrink-0"
      />
      <Image src={media.logoLight} alt="" width={size} height={size} loading="lazy" className="on-light shrink-0" />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="font-display text-[1.05rem] font-bold tracking-normal">{site.name}</span>
        <span className="mt-1.5 font-latin text-[0.58rem] font-bold tracking-[0.32em] text-accent" dir="ltr">
          {site.nameEn.toUpperCase()}
        </span>
      </span>
    </span>
  );
}
