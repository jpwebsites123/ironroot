import Link from 'next/link';
import { company, navLinks, services, serviceAreasShort } from '@/config/site';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-offwhite border-t border-charcoal-line">
      <div className="container-wide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
        <div>
          <div className="flex flex-col leading-none mb-4">
            <span className="font-display text-2xl tracking-wide text-offwhite">{company.shortName.toUpperCase()}</span>
            <span className="font-mono text-[10px] tracking-widest2 uppercase text-stone">{company.tagline}</span>
          </div>
          <p className="text-stone text-sm leading-relaxed max-w-xs">
            Built on hard work since {company.founded}. Landscape design, hardscaping, and outdoor
            transformations for properties across the region.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href={company.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IronRoot Landscaping on Instagram"
              className="w-10 h-10 flex items-center justify-center border border-charcoal-line hover:border-forest-bright hover:text-forest-bright transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IronRoot Landscaping on Facebook"
              className="w-10 h-10 flex items-center justify-center border border-charcoal-line hover:border-forest-bright hover:text-forest-bright transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M15 8h2V4h-2c-2.2 0-4 1.8-4 4v2H9v4h2v8h4v-8h2.6l.4-4H15V8z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-5">Quick Links</h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-stone hover:text-offwhite text-sm transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5">Services</h3>
          <ul className="space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="text-stone hover:text-offwhite text-sm transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5">Contact</h3>
          <ul className="space-y-3 text-sm text-stone">
            <li>
              <a href={company.phoneHref} className="hover:text-offwhite transition-colors">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-offwhite transition-colors">
                {company.email}
              </a>
            </li>
            <li>{company.address}</li>
          </ul>

          <h3 className="eyebrow mb-3 mt-6">Service Areas</h3>
          <p className="text-stone text-sm leading-relaxed">{serviceAreasShort()}</p>
        </div>
      </div>

      <div className="border-t border-charcoal-line">
        <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-xs text-stone font-mono tracking-wide">
          <span>© 2026 {company.name}. All Rights Reserved.</span>
          <span>{company.license}</span>
        </div>
      </div>
    </footer>
  );
}
