import { AboutResume } from '@/sections/AboutResume';
import { Faq } from '@/sections/Faq';
import { FinalCta } from '@/sections/FinalCta';
import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { PlatformChips } from '@/sections/PlatformChips';
import { Process } from '@/sections/Process';
import { SelectedWork } from '@/sections/SelectedWork';
import { Services } from '@/sections/Services';
import { ValueIntro } from '@/sections/ValueIntro';

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#0A0A0B]"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <ValueIntro />
        <PlatformChips />
        <SelectedWork />
        <Services />
        <Process />
        <AboutResume />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
