'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import type { Project, ProjectCategory } from '@/config/site';
import ProjectCard from './ProjectCard';

const categories: ('All' | ProjectCategory)[] = ['All', 'Interlocking', 'Landscaping', 'Lawns', 'Retaining Walls', 'Gardens'];

export default function ProjectsGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
  }, [selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openProject = (p: Project) => {
    setSelected(p);
    setPhotoIndex(0);
  };

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`font-mono text-xs tracking-widest2 uppercase px-5 py-3 border transition-colors ${
              active === cat
                ? 'bg-forest-bright text-charcoal border-forest-bright'
                : 'bg-transparent text-stone border-charcoal-line hover:border-forest-bright hover:text-offwhite'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={openProject} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-stone text-center py-20">No projects in this category yet — check back soon.</p>
      )}

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/97 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} project details`}
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            aria-label="Close project details"
            className="absolute top-5 right-5 md:top-8 md:right-8 w-11 h-11 flex items-center justify-center border border-charcoal-line text-offwhite hover:border-forest-bright hover:text-forest-bright transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-charcoal-soft cut-br-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 md:h-[440px]">
              <Image
                src={selected.gallery[photoIndex] ?? selected.coverImage}
                alt={`${selected.name} photo ${photoIndex + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            {selected.gallery.length > 1 && (
              <div className="flex gap-3 p-4 overflow-x-auto">
                {selected.gallery.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setPhotoIndex(i)}
                    className={`relative shrink-0 w-24 h-16 overflow-hidden border-2 ${
                      i === photoIndex ? 'border-forest-bright' : 'border-transparent'
                    }`}
                    aria-label={`View photo ${i + 1}`}
                  >
                    <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 md:p-8">
              <span className="font-mono text-[10px] tracking-widest2 uppercase bg-forest-bright text-charcoal font-bold px-3 py-1.5 inline-block">
                {selected.category}
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-offwhite tracking-wide mt-4">{selected.name}</h2>
              <p className="font-mono text-xs text-stone mt-2 uppercase tracking-wide">{selected.location}</p>

              <p className="text-stone text-base leading-relaxed mt-5 max-w-2xl">{selected.description}</p>

              <div className="mt-6">
                <span className="eyebrow">Services Completed</span>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selected.servicesCompleted.map((s) => (
                    <span key={s} className="text-xs text-offwhite border border-charcoal-line px-3 py-1.5">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
