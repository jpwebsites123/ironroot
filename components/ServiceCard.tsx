import Image from 'next/image';
import Link from 'next/link';
import type { Service } from '@/config/site';

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative bg-charcoal-soft cut-br-sm overflow-hidden flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={service.image}
          alt={`${service.name} project example`}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-2xl text-offwhite mb-2 tracking-wide">{service.name}</h3>
        <p className="text-stone text-sm leading-relaxed flex-1">{service.shortDescription}</p>
        <Link
          href={`/services#${service.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-mono text-xs tracking-widest2 uppercase text-forest-bright group-hover:gap-3 transition-all"
        >
          Learn More
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
