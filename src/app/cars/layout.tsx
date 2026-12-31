import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingWhatsApp, SocialSidebar } from "@/components/layout/SocialSidebar";

/** Shell of the inner car pages: same header and footer as the home page, header always solid. */
export default function CarsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-full focus:bg-gold-grad focus:px-5 focus:py-2 focus:text-on-gold"
      >
        تخطي إلى المحتوى
      </a>
      <Navbar alwaysSolid />
      <main id="main">{children}</main>
      <Footer />
      <SocialSidebar />
      <FloatingWhatsApp />
    </>
  );
}
