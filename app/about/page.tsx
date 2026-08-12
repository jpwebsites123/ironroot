import type { Metadata } from 'next';
import Image from 'next/image';
import { company, companyValues, img } from '@/config/site';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'About',
  description: `The story, standards, and crew behind ${company.name} — a locally owned landscaping company built on hard work.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[56vh] min-h-[420px] flex items-end overflow-hidden">
        <Image src={img.heroAbout} alt="A member of the IronRoot crew planting a garden bed" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/20" />
        <div className="relative container-wide pb-16">
          <span className="eyebrow block mb-4">Since {company.founded}</span>
          <h1 className="font-display text-5xl md:text-7xl tracking-wide text-offwhite">BUILT ON HARD WORK.</h1>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-offwhite py-24 md:py-32">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <span className="eyebrow">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">
              A LOCAL CREW THAT TREATS EVERY YARD LIKE ITS OWN.
            </h2>
            <div className="text-stone-dark text-lg leading-relaxed mt-6 space-y-4">
              <p>
                {company.name} started with a single truck, a trailer of hand tools, and a simple idea: show up
                when you say you will, and do the work right the first time. Over {new Date().getFullYear() - company.founded}+
                {' '}years, that idea hasn&rsquo;t changed — even as the crew, the equipment, and the scale of the
                projects have grown.
              </p>
              <p>
                We&rsquo;re still a locally owned company, still run by people who pick up the phone, and still
                built around the same standards we started with: reliability, craftsmanship, and genuine pride in
                every property we touch.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="relative h-80 md:h-[440px] cut-tl overflow-hidden">
              <Image src={img.ourStory} alt="Early morning on an IronRoot job site" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* OUR STANDARDS / VALUES */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-wide">
          <ScrollReveal className="text-center flex flex-col items-center">
            <span className="eyebrow">Our Standards</span>
            <h2 className="font-display text-4xl md:text-6xl tracking-wide text-offwhite mt-3 max-w-3xl">
              THE FIVE RULES WE DON&rsquo;T BEND ON.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-charcoal-line mt-14">
            {companyValues.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="bg-charcoal p-7 h-full">
                  <span className="font-mono text-xs text-forest-bright tracking-widest2">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl text-offwhite tracking-wide mt-4">{v.title}</h3>
                  <p className="text-stone text-sm leading-relaxed mt-3">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR CREW */}
      <section className="bg-offwhite py-24 md:py-32">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal className="order-2 lg:order-1">
            <div className="relative h-80 md:h-[440px] cut-br overflow-hidden">
              <Image src={img.crew} alt="The IronRoot Landscaping crew on site" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120} className="order-1 lg:order-2">
            <span className="eyebrow">Our Crew</span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">
              EXPERIENCED HANDS ON EVERY PROJECT.
            </h2>
            <p className="text-stone-dark text-lg leading-relaxed mt-6">
              Every crew is led by a foreman with a decade or more running landscaping projects. We keep crews
              small enough to move fast and experienced enough that nothing on your property is a surprise. New
              hires train under senior crew members for a full season before running a job on their own.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* OUR EQUIPMENT */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <span className="eyebrow">Our Equipment</span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide text-offwhite mt-3">
              PROFESSIONAL-GRADE, PROPERLY MAINTAINED.
            </h2>
            <p className="text-stone text-lg leading-relaxed mt-6">
              We own and maintain our own compaction equipment, excavation machinery, and grading tools rather
              than renting job to job. That means less downtime, more consistent results, and a crew that knows
              exactly how their equipment handles on your property.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="relative h-80 md:h-[440px] cut-tl overflow-hidden">
              <Image src={img.equipment} alt="Landscaping equipment staged on a job site" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WHY WE DO IT */}
      <section className="bg-offwhite py-24 md:py-32">
        <div className="container-wide max-w-3xl mx-auto text-center">
          <ScrollReveal className="flex flex-col items-center">
            <span className="eyebrow">Why We Do It</span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">
              WE BUILD SPACES FAMILIES ACTUALLY USE.
            </h2>
            <p className="text-stone-dark text-lg leading-relaxed mt-6">
              A backyard patio hosts birthdays. A rebuilt front walkway is the first thing you see coming home.
              That&rsquo;s the part of this work that keeps us at it — building the outdoor spaces people actually
              live in, not just photograph once and forget.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        image={img.finalCta}
        eyebrow="Work With Us"
        headline="LET'S BUILD SOMETHING GREAT."
        buttonLabel="Get Your Free Estimate"
      />
    </>
  );
}
