import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingWhatsApp, SocialSidebar } from "@/components/layout/SocialSidebar";
import { About } from "@/components/sections/About";
import { CarsGallery } from "@/components/sections/CarsGallery";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { reviews } from "@/data/reviews";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-full focus:bg-gold-grad focus:px-5 focus:py-2 focus:text-on-gold"
      >
        تخطي إلى المحتوى
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <div aria-hidden className="gold-rule" />
        <CarsGallery />
        <div aria-hidden className="gold-rule" />
        <VideoShowcase />
        <div aria-hidden className="gold-rule" />
        {reviews.length > 0 && (
          <>
            <Reviews />
            <div aria-hidden className="gold-rule" />
          </>
        )}
        <Faq />
        <div aria-hidden className="gold-rule" />
        <Contact />
      </main>
      <Footer />
      <SocialSidebar />
      <FloatingWhatsApp />
    </>
  );
}
