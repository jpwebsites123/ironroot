'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';

export default function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] md:aspect-[21/9] select-none overflow-hidden cut-br"
      onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      {/* After photo — full layer, base */}
      <div className="absolute inset-0">
        <Image src={after} alt="After the transformation" fill sizes="100vw" className="object-cover" />
        <span className="absolute top-5 right-5 font-mono text-[10px] tracking-widest2 uppercase bg-forest-bright text-charcoal font-bold px-3 py-1.5">
          After
        </span>
      </div>

      {/* Before photo — clipped to the slider position */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before} alt="Before the transformation" fill sizes="100vw" className="object-cover" />
        <span className="absolute top-5 left-5 font-mono text-[10px] tracking-widest2 uppercase bg-charcoal text-offwhite font-bold px-3 py-1.5">
          Before
        </span>
      </div>

      {/* Handle line */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-offwhite pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      />

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        onMouseDown={() => (dragging.current = true)}
        aria-label="Drag to compare before and after photos"
        className="blade-range absolute top-1/2 left-0 w-full -translate-y-1/2 cursor-ew-resize"
        style={{ zIndex: 10 }}
      />
    </div>
  );
}
