'use client';

import { ArrowUpIcon } from '@/components/Icons';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function Footer() {
  const { site, nav, capabilities, footer } = PORTFOLIO_CONTENT;

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  };

  return (
    <footer className="border-t border-line bg-band pt-16 pb-12">
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Contact Column (4 cols) */}
          <div className="space-y-3 lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-mono text-base font-semibold text-primary"
            >
              <span className="h-2 w-2 rounded-full bg-live" aria-hidden="true" />
              <span>
                rafly<span className="text-accent">.dev</span>
              </span>
            </a>
            <p className="text-sm text-muted">{site.role}</p>
            <p className="text-sm text-muted">{site.location}</p>
            <a
              href={`mailto:${site.email}`}
              className="inline-block pt-1 text-sm text-primary transition-colors hover:text-accent"
            >
              {site.email}
            </a>
          </div>

          {/* Site Links (2 cols) */}
          <div className="lg:col-span-2">
            <p className="mono-motif mb-4">SITE</p>
            <ul className="space-y-2.5 text-sm text-muted">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-primary"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href={site.cvUrl}
                  download="Rafly-Ridho-Sukardi-Resume.pdf"
                  className="transition-colors hover:text-primary"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Capabilities Links (4 cols) */}
          <div className="lg:col-span-4">
            <p className="mono-motif mb-4">CAPABILITIES</p>
            <ul className="space-y-2.5 text-sm text-muted">
              {capabilities.disciplines.map((item) => (
                <li key={item.number}>
                  <a
                    href="#capabilities"
                    className="transition-colors hover:text-primary"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials (2 cols) */}
          <div className="lg:col-span-2">
            <p className="mono-motif mb-4">SOCIALS</p>
            <ul className="space-y-2.5 text-sm text-muted">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {site.copyrightYear} {site.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-primary"
          >
            <span>Back to top</span>
            <ArrowUpIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
}
