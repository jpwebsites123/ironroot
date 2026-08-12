import Image from 'next/image';
import Link from 'next/link';

type Props = {
  image: string;
  eyebrow?: string;
  headline: string;
  text?: string;
  buttonLabel: string;
  buttonHref?: string;
};

export default function CTASection({ image, eyebrow, headline, text, buttonLabel, buttonHref = '/contact' }: Props) {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-charcoal/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/60" />

      <div className="relative container-wide text-center flex flex-col items-center">
        {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
        <h2 className="font-display text-4xl md:text-6xl text-offwhite tracking-wide max-w-4xl leading-[1.05]">
          {headline}
        </h2>
        {text && <p className="text-stone text-lg mt-6 max-w-xl">{text}</p>}
        <Link
          href={buttonHref}
          className="mt-10 inline-flex items-center bg-forest-bright text-charcoal font-mono text-sm tracking-widest2 uppercase font-bold px-10 py-5 cut-br hover:bg-offwhite transition-colors duration-300"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
