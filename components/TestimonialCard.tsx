type Testimonial = {
  name: string;
  location: string;
  project: string;
  rating: number;
  quote: string;
};

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-charcoal-soft border border-charcoal-line p-8 flex flex-col h-full">
      <div className="flex gap-1 mb-5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={i < testimonial.rating ? '#3E7A4C' : 'none'}
            stroke="#3E7A4C"
            strokeWidth="1.4"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <p className="text-offwhite text-lg leading-relaxed flex-1">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-6 pt-6 border-t border-charcoal-line">
        <p className="font-display text-lg text-offwhite tracking-wide">{testimonial.name}</p>
        <p className="font-mono text-xs text-stone mt-1 uppercase tracking-wide">
          {testimonial.project} — {testimonial.location}
        </p>
      </div>
    </div>
  );
}
