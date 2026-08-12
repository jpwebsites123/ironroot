import { processSteps } from '@/config/site';
import ScrollReveal from './ScrollReveal';

export default function ProcessSteps() {
  return (
    <section className="bg-charcoal py-28 md:py-36">
      <div className="container-wide">
        <ScrollReveal>
          <span className="eyebrow">How It Works</span>
          <h2 className="font-display text-4xl md:text-6xl tracking-wide text-offwhite mt-3">
            FOUR STEPS. NO SURPRISES.
          </h2>
        </ScrollReveal>

        <div className="relative mt-16">
          <div className="hidden lg:block absolute top-[26px] left-0 right-0 h-px bg-charcoal-line overflow-hidden">
            <div className="line-grow h-full bg-forest-bright" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 120}>
                <div className="relative">
                  <span className="font-mono text-sm text-forest-bright tracking-widest2 relative z-10 bg-charcoal pr-3">
                    {step.step}
                  </span>
                  <h3 className="font-display text-2xl text-offwhite tracking-wide mt-5">{step.title}</h3>
                  <p className="text-stone text-sm leading-relaxed mt-3">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
