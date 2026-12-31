import { site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons";

/**
 * WhatsApp and the showroom's accounts, in display order. href null = account not
 * set up yet: shown greyed out with "قريبًا", never as a link.
 */
export const socialLinks = [
  { href: whatsappLink(defaultMessage), label: "واتساب", Icon: WhatsAppIcon },
  { href: site.social.facebook, label: "فيسبوك", Icon: FacebookIcon },
  { href: site.social.instagram, label: "إنستجرام", Icon: InstagramIcon },
  { href: site.social.tiktok, label: "تيك توك", Icon: TikTokIcon },
] as const;
