import type { Metadata } from 'next';
import Image from 'next/image';
import { company, img } from '@/config/site';
import EstimateForm from '@/components/EstimateForm';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact / Free Estimate',
  description: `Request a free landscaping estimate from ${company.name}. Call ${company.phone} or fill out our project form.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="relative h-[46vh] min-h-[340px] flex items-end overflow-hidden">
        <Image src={img.heroContact} alt="A finished paver walkway leading to a front door" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/20" />
        <div className="relative container-wide pb-14">
          <span className="eyebrow block mb-4">Get In Touch</span>
          <h1 className="font-display text-5xl md:text-7xl tracking-wide text-offwhite">LET&rsquo;S BUILD SOMETHING GREAT.</h1>
        </div>
      </section>

      <section className="bg-charcoal py-20 md:py-28">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14">
          <ScrollReveal>
            <span className="eyebrow">Free Estimate Request</span>
            <h2 className="font-display text-3xl md:text-4xl tracking-wide text-offwhite mt-3 mb-10">
              Tell Us About Your Project
            </h2>
            <EstimateForm />
          </ScrollReveal>

          <ScrollReveal delay={120} className="space-y-10">
            <div>
              <span className="eyebrow">Call or Email</span>
              <div className="mt-4 space-y-3">
                <a href={company.phoneHref} className="block font-display text-3xl text-offwhite hover:text-forest-bright transition-colors">
                  {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="block text-stone hover:text-offwhite transition-colors">
                  {company.email}
                </a>
              </div>
            </div>

            <div>
              <span className="eyebrow">Business Hours</span>
              <ul className="mt-4 space-y-2">
                {company.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 text-sm text-stone border-b border-charcoal-line pb-2">
                    <span>{h.days}</span>
                    <span className="text-offwhite">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow">Service Area</span>
              <p className="text-stone text-sm mt-4 leading-relaxed">{company.address}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {company.serviceAreas.map((area) => (
                  <span key={area} className="text-xs text-offwhite border border-charcoal-line px-3 py-1.5">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Follow Along</span>
              <div className="flex gap-3 mt-4">
                <a
                  href={company.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-widest2 uppercase text-stone hover:text-forest-bright transition-colors"
                >
                  Instagram
                </a>
                <span className="text-charcoal-line">/</span>
                <a
                  href={company.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-widest2 uppercase text-stone hover:text-forest-bright transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SERVICE AREA MAP */}
      <section className="bg-offwhite py-20 md:py-24">
        <div className="container-wide">
          <ScrollReveal>
            <span className="eyebrow">Where We Work</span>
            <h2 className="font-display text-3xl md:text-4xl tracking-wide mt-3 mb-8">Proudly Serving the Region</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="relative h-80 md:h-[420px] cut-br-sm overflow-hidden border border-stone-light">
              <iframe
                title="IronRoot Landscaping service area map"
                className="w-full h-full grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
