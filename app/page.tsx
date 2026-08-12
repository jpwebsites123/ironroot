import Image from 'next/image';
import Link from 'next/link';
import { img, services, testimonials, beforeAfter } from '@/config/site';
import StatsSection from '@/components/StatsSection';
import ServiceCard from '@/components/ServiceCard';
import WhyChooseUs from '@/components/WhyChooseUs';
import ProcessSteps from '@/components/ProcessSteps';
import TestimonialCard from '@/components/TestimonialCard';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] flex items-end overflow-hidden">
        <Image
          src={img.heroHome}
          alt="A professionally landscaped backyard with a stone patio and layered garden beds"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30" />
        <div className="absolute inset-0 bg-charcoal/20" />

        <div className="relative container-wide pb-20 md:pb-28">
          <span className="reveal in-view eyebrow block mb-6">Landscape Design &amp; Hardscaping</span>
          <h1 className="reveal in-view font-display text-5xl sm:text-6xl md:text-8xl leading-[0.98] tracking-wide text-offwhite max-w-5xl" style={{ animationDelay: '120ms' }}>
            BUILT TO LAST.
            <br />
            DESIGNED TO IMPRESS.
          </h1>
          <p className="reveal in-view text-stone text-lg md:text-xl mt-7 max-w-xl leading-relaxed" style={{ animationDelay: '260ms' }}>
            Professional landscaping, hardscaping, and outdoor transformations built with precision.
          </p>

          <div className="reveal in-view flex flex-col sm:flex-row gap-4 mt-10" style={{ animationDelay: '380ms' }}>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center bg-forest-bright text-charcoal font-mono text-sm tracking-widest2 uppercase font-bold px-9 py-5 cut-br hover:bg-offwhite transition-colors duration-300"
            >
              Get a Free Estimate
            </Link>
            <Link
              href="/projects"
              className="inline-flex justify-center items-center border border-offwhite/40 text-offwhite font-mono text-sm tracking-widest2 uppercase font-bold px-9 py-5 hover:border-forest-bright hover:text-forest-bright transition-colors duration-300"
            >
              View Our Work
            </Link>
          </div>

          <p className="reveal in-view font-mono text-xs tracking-widest2 uppercase text-stone mt-10" style={{ animationDelay: '480ms' }}>
            Licensed • Insured • Professional
          </p>
        </div>
      </section>

      <StatsSection />

      {/* SERVICES PREVIEW */}
      <section className="bg-charcoal py-28 md:py-36">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <span className="eyebrow">What We Do</span>
                <h2 className="font-display text-4xl md:text-6xl tracking-wide text-offwhite mt-3">
                  FULL-SCOPE OUTDOOR SERVICES.
                </h2>
              </div>
              <Link
                href="/services"
                className="font-mono text-xs tracking-widest2 uppercase text-forest-bright hover:text-offwhite transition-colors whitespace-nowrap"
              >
                View All Services →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {services.map((service, i) => (
              <ScrollReveal key={service.slug} delay={(i % 4) * 90}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* BEFORE / AFTER */}
      <section className="bg-offwhite py-28 md:py-36">
        <div className="container-wide">
          <ScrollReveal className="text-center flex flex-col items-center">
            <span className="eyebrow">Featured Transformation</span>
            <h2 className="font-display text-4xl md:text-6xl tracking-wide mt-3 max-w-3xl">
              FROM ORDINARY TO OUTSTANDING.
            </h2>
            <p className="text-stone-dark mt-4 max-w-lg">Drag the slider to see the full transformation.</p>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="mt-14">
              <BeforeAfterSlider before={beforeAfter.before} after={beforeAfter.after} />
            </div>
          </ScrollReveal>

          <div className="flex justify-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center bg-charcoal text-offwhite font-mono text-sm tracking-widest2 uppercase font-bold px-9 py-5 cut-br-sm hover:bg-forest-bright hover:text-charcoal transition-colors duration-300"
            >
              See More Projects
            </Link>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* TESTIMONIALS */}
      <section className="bg-offwhite py-28 md:py-36">
        <div className="container-wide">
          <ScrollReveal>
            <span className="eyebrow">Client Reviews</span>
            <h2 className="font-display text-4xl md:text-6xl tracking-wide mt-3">WHAT PROPERTY OWNERS SAY.</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100}>
                <TestimonialCard testimonial={t} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        image={img.finalCta}
        eyebrow="Let's Get Started"
        headline="READY TO TRANSFORM YOUR PROPERTY?"
        text="Tell us what you have in mind. We'll help bring it to life."
        buttonLabel="Get Your Free Estimate"
      />
    </>
  );
}
