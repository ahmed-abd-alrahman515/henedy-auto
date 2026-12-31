import { Quote, Star } from "lucide-react";
import { site } from "@/config/site";
import { reviews } from "@/data/reviews";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon } from "@/components/ui/SocialIcons";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-accent" role="img" aria-label={`${n} من 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} fill={i < n ? "currentColor" : "none"} aria-hidden />
      ))}
    </span>
  );
}

export function Reviews() {
  // Hidden until real customer reviews are added: no sample cards on the live site.
  if (reviews.length === 0) return null;
  const reviewsUrl = `${site.social.facebook.replace(/\/$/, "")}/reviews`;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative isolate overflow-hidden bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 id="reviews-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
              آراء عملائنا
            </h2>
            <p className="mt-4 max-w-[34rem] text-lg text-paper/65">
              {`تجارب حقيقية لعملاء اشتروا من ${site.name}.`}
            </p>
          </Reveal>
          <ButtonLink href={reviewsUrl} external variant="outline" icon={<FacebookIcon size={17} />} className="self-start md:self-auto">
            اكتب تقييمك على فيسبوك
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name + r.text.slice(0, 12)} className="card-lux flex flex-col rounded-3xl p-7">
              <Quote size={28} className="text-accent" aria-hidden />
              <blockquote className="mt-5 flex-1 text-lg leading-[1.9] text-paper/85">{r.text}</blockquote>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                <div>
                  <p className="font-display font-bold">{r.name}</p>
                  {r.car && <p className="text-sm text-paper/65">{r.car}</p>}
                </div>
                {r.rating ? <Stars n={r.rating} /> : r.source && <span className="text-xs text-paper/60">{r.source}</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
