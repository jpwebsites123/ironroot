import { whyChooseUs } from '@/config/site';
import ScrollReveal from './ScrollReveal';

const icons: Record<string, JSX.Element> = {
  'Experienced Crew': (
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
  ),
  'Quality Materials': <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" />,
  'Reliable Scheduling': (
    <>
      <rect x="3" y="4" width="18" height="18" rx="1" />
      <path d="M3 10h18M8 2v4M16 2v4" />
    </>
  ),
  'Detailed Workmanship': <path d="M12 2l2.4 5.6L20 9l-4.4 3.8L17 19l-5-3.2L7 19l1.4-6.2L4 9l5.6-1.4L12 2z" />,
  'Clear Communication': <path d="M21 11.5a8.4 8.4 0 01-8.9 8.4 9 9 0 01-3.6-.8L3 20l1-4.5A8.4 8.4 0 0112.5 3a8.4 8.4 0 018.5 8.5z" />,
  'Clean Job Sites': <path d="M4 4h16l-1.5 14.5a2 2 0 01-2 1.5H7.5a2 2 0 01-2-1.5L4 4zM9 9v6M15 9v6" />,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-offwhite py-28 md:py-36">
      <div className="container-wide">
        <ScrollReveal>
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="font-display text-4xl md:text-6xl tracking-wide mt-3 max-w-2xl">
            LANDSCAPING DONE RIGHT.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-light mt-14">
          {whyChooseUs.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 80}>
              <div className="bg-offwhite p-8 h-full">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E3D28" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {icons[item.title]}
                </svg>
                <h3 className="font-display text-2xl tracking-wide mt-5">{item.title}</h3>
                <p className="text-stone-dark text-sm leading-relaxed mt-3">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
