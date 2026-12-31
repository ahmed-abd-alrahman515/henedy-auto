import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { socialLinks as items } from "@/components/ui/socialLinks";

/** Desktop: slim rail on the left edge. */
export function SocialSidebar() {
  return (
    <aside aria-label="تواصل اجتماعي" className="fixed top-1/2 left-0 z-40 hidden -translate-y-1/2 lg:block">
      <ul className="flex flex-col border border-s-0 border-line bg-ink/70 backdrop-blur-md">
        {items.map(({ href, label, Icon }) => (
          <li key={label} className="group relative">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-12 place-items-center text-paper/75 transition-colors hover:bg-gold-grad hover:text-on-gold focus-visible:bg-gold-grad focus-visible:text-on-gold"
              >
                <Icon size={19} />
              </a>
            ) : (
              <span className="grid size-12 place-items-center text-paper/35" aria-label={`${label}: قريبًا`} role="img">
                <Icon size={19} />
              </span>
            )}
            <span
              role="tooltip"
              className="pointer-events-none absolute top-1/2 left-full ms-0 ml-3 -translate-x-1 -translate-y-1/2 rounded-full bg-paper px-3 py-1 text-xs whitespace-nowrap text-ink opacity-0 transition-all duration-200 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100"
            >
              {href ? label : `${label}: قريبًا`}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Mobile/tablet: WhatsApp is the one floating action. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-5 left-5 z-40 grid size-14 place-items-center rounded-full bg-gold-grad text-on-gold shadow-[0_8px_24px_rgb(0_0_0/0.45)] transition-transform active:scale-95 lg:hidden"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
