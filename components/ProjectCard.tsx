'use client';

import Image from 'next/image';
import type { Project } from '@/config/site';

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <button
      onClick={() => onOpen(project)}
      className="group relative block w-full text-left bg-charcoal-soft cut-br-sm overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest-bright"
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={project.coverImage}
          alt={`${project.name} in ${project.location}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          loading="lazy"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-widest2 uppercase bg-forest-bright text-charcoal font-bold px-3 py-1.5">
          {project.category}
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-xl text-offwhite tracking-wide">{project.name}</h3>
          <p className="font-mono text-xs text-stone mt-1">{project.location}</p>
        </div>
      </div>
    </button>
  );
}
