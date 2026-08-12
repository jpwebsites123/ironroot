import { stats } from '@/config/site';
import ScrollReveal from './ScrollReveal';

export default function StatsSection() {
  return (
    <section className="bg-forest-deep border-y border-charcoal-line">
      <div className="container-wide grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 100}>
            <div
              className={`py-14 px-6 text-center border-charcoal-line ${
                i !== 0 ? 'border-l' : ''
              } ${i < 2 ? 'border-b md:border-b-0' : ''}`}
            >
              <div className="font-display text-5xl md:text-6xl text-forest-bright tracking-wide">{stat.value}</div>
              <div className="font-mono text-[11px] tracking-widest2 uppercase text-stone mt-3">{stat.label}</div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
