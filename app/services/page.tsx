import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { img, services } from '@/config/site';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Landscape design, interlocking & pavers, retaining walls, sod installation, lawn care, garden design, outdoor lighting, and property maintenance.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden">
        <Image src={img.heroServices} alt="Crew installing interlocking pavers on a patio" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/20" />
        <div className="relative container-wide pb-16">
          <span className="eyebrow block mb-4">What We Offer</span>
          <h1 className="font-display text-5xl md:text-7xl tracking-wide text-offwhite">OUR SERVICES</h1>
        </div>
      </section>

      <section className="bg-offwhite">
        {services.map((service, i) => {
          const reversed = i % 2 === 1;
          return (
            <div
              key={service.slug}
              id={service.slug}
              className={`border-b border-stone-light scroll-mt-24 ${i % 2 === 0 ? 'bg-offwhite' : 'bg-stone-light/40'}`}
            >
              <div className="container-wide py-20 md:py-28">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <ScrollReveal>
                    <div className="relative h-72 md:h-[420px] cut-br overflow-hidden">
                      <Image
                        src={service.image}
                        alt={`${service.name} example project`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        loading={i < 2 ? undefined : 'lazy'}
                        className="object-cover"
                      />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={100}>
                    <span className="font-mono text-xs tracking-widest2 uppercase text-forest-bright">
                      {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">{service.name}</h2>
                    <p className="text-stone-dark text-lg leading-relaxed mt-5">{service.longDescription}</p>

                    <ul className="mt-6 space-y-3">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-charcoal text-sm">
                          <span className="mt-1.5 w-2 h-2 bg-forest-bright shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center bg-charcoal text-offwhite font-mono text-xs tracking-widest2 uppercase font-bold px-8 py-4 cut-br-sm hover:bg-forest-bright hover:text-charcoal transition-colors duration-300"
                    >
                      Get an Estimate
                    </Link>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CTASection
        image={img.finalCta}
        eyebrow="Not Sure Where to Start?"
        headline="LET'S TALK THROUGH YOUR PROPERTY."
        text="Every project starts with a conversation and a walk of the site — no obligation."
        buttonLabel="Request a Free Estimate"
      />
    </>
  );
}
