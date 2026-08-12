import type { Metadata } from 'next';
import Image from 'next/image';
import { img, projects } from '@/config/site';
import ProjectsGallery from '@/components/ProjectsGallery';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse completed landscaping, interlocking, retaining wall, lawn, and garden projects across the region.',
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden">
        <Image src={img.heroProjects} alt="A completed retaining wall and terraced garden project" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/20" />
        <div className="relative container-wide pb-16">
          <span className="eyebrow block mb-4">Our Work</span>
          <h1 className="font-display text-5xl md:text-7xl tracking-wide text-offwhite">PROJECTS</h1>
        </div>
      </section>

      <section className="bg-charcoal py-20 md:py-28">
        <div className="container-wide">
          <ProjectsGallery projects={projects} />
        </div>
      </section>

      <CTASection
        image={img.finalCta}
        eyebrow="Like What You See?"
        headline="YOUR PROPERTY COULD BE NEXT."
        buttonLabel="Get a Free Estimate"
      />
    </>
  );
}
