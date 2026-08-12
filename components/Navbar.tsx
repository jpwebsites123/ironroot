'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { company, navLinks } from '@/config/site';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-charcoal/95 backdrop-blur-sm shadow-[0_2px_0_0_rgba(62,122,76,0.4)]' : 'bg-transparent'
      }`}
    >
      <div className="container-wide flex items-center justify-between h-20 md:h-24">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-display text-2xl md:text-3xl tracking-wide text-offwhite group-hover:text-forest-bright transition-colors">
            {company.shortName.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] tracking-widest2 uppercase text-stone">
            {company.tagline}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative font-mono text-xs tracking-widest2 uppercase pb-1 transition-colors ${
                  active ? 'text-offwhite' : 'text-stone hover:text-offwhite'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-forest-bright transition-all duration-300 ${
                    active ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center bg-forest-bright text-charcoal font-mono text-xs tracking-widest2 uppercase font-bold px-6 py-3 cut-br-sm hover:bg-offwhite transition-colors duration-300"
          >
            Free Estimate
          </Link>

          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
          >
            <span className={`block h-[2px] w-7 bg-offwhite transition-transform duration-300 ${open ? 'translate-y-[8px] rotate-45' : ''}`} />
            <span className={`block h-[2px] w-7 bg-offwhite transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block h-[2px] w-7 bg-offwhite transition-transform duration-300 ${open ? '-translate-y-[8px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-20 bottom-0 bg-charcoal transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col px-8 pt-10 gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-4xl text-offwhite py-4 border-b border-charcoal-line hover:text-forest-bright transition-colors"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-8 inline-flex justify-center items-center bg-forest-bright text-charcoal font-mono text-sm tracking-widest2 uppercase font-bold px-6 py-4 cut-br-sm"
          >
            Free Estimate
          </Link>
          <a href={company.phoneHref} className="mt-6 font-mono text-stone text-sm tracking-wide">
            {company.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
