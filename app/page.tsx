import { AboutResume } from '@/sections/AboutResume';
import { Capabilities } from '@/sections/Capabilities';
import { Faq } from '@/sections/Faq';
import { FinalCta } from '@/sections/FinalCta';
import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { SelectedWork } from '@/sections/SelectedWork';

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <SelectedWork />
        <Capabilities />
        <AboutResume />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
