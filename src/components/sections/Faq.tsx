import { site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/data/faq";
import { FaqExplorer } from "./FaqExplorer";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ink py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2 id="faq-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
            أسئلة شائعة
          </h2>
          <p className="mt-4 max-w-[34rem] text-lg text-paper/65">
            إجابات سريعة عن معرض {site.name} للسيارات في مدينة نصر: التوافر، والسعر، والمعاينة، والمكان.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="mt-10">
          <FaqExplorer items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
