import { PillButton } from '@/components/PillButton';
import { Header } from '@/sections/Header';
import { Footer } from '@/sections/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="studio-container flex min-h-[68vh] flex-col items-start justify-center py-24">
        <p className="mono-motif text-accent">404 · Page Not Found</p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-primary">
          This page could not be found.
        </h1>
        <p className="mt-4 max-w-md text-base text-muted">
          The link you followed may be outdated. Return to the main portfolio to explore selected engineering work and credentials.
        </p>
        <div className="mt-8">
          <PillButton href="/" label="Return to portfolio" variant="primary" />
        </div>
      </main>
      <Footer />
    </>
  );
}
