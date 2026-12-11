"use client"

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Marquee, useIsMarqueeCopy } from "./ui/marquee";
import { LinkedinIcon } from "./icons";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { useAchievements } from "./achievements/AchievementsProvider";
import { useLang } from "@/i18n/LanguageProvider";

/** Foto da pessoa ou, se não houver, as iniciais do nome num círculo rosa. */
function Avatar({ name, image, size, className }: { name: string; image?: string; size: number; className: string }) {
  if (image) return <Image src={image} alt="" width={size} height={size} className={`${className} object-cover`} />;
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
  return (
    <span
      aria-hidden="true"
      style={{ fontSize: size * 0.38 }}
      className={`${className} items-center justify-center bg-gradient-to-br from-brand-500 to-brand2-500 font-semibold text-white`}
    >
      {initials}
    </span>
  );
}

function TestimonialCard({ testimonial, onOpen }: { testimonial: Testimonial; onOpen: () => void }) {
  const { name, relation, organization, image, linkedin, text } = testimonial;
  const { lang, t } = useLang();
  // Nas cópias do carrossel: clicável, mas fora do Tab (senão o teclado passaria 4x por cada card)
  const tabIndex = useIsMarqueeCopy() ? -1 : undefined;
  return (
    <figure className="relative w-full overflow-hidden rounded-xl border border-border/50 bg-card/80 hover:bg-card hover:border-brand-500/40 transition-colors">
      <button
        type="button"
        onClick={onOpen}
        tabIndex={tabIndex}
        className="block w-full text-left p-3 sm:p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 rounded-xl"
        aria-label={t.testimonials.readFull(name)}
      >
        <div className="flex flex-row items-start gap-2.5">
          <Avatar name={name} image={image} size={32} className="w-8 h-8 rounded-full hidden sm:flex shrink-0 mt-0.5" />
          <div className="flex flex-col min-w-0">
            <figcaption className="text-xs sm:text-sm font-medium leading-tight">{name}</figcaption>
            <p className="text-[10px] sm:text-xs text-foreground/50 mt-0.5">{relation[lang]}</p>
            {organization && <p className="text-[10px] sm:text-xs text-foreground/40">{organization}</p>}
          </div>
        </div>
        <blockquote className="mt-2 text-xs sm:text-sm text-foreground/70 leading-relaxed line-clamp-5 sm:line-clamp-6">
          &ldquo;{text[lang]}&rdquo;
        </blockquote>
        <span className="mt-1.5 inline-block text-[10px] sm:text-xs text-brand-500 font-medium">{t.testimonials.readMore}</span>
      </button>
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabIndex}
          className="absolute top-3 right-3 hidden sm:inline-flex p-1 rounded text-brand-500 hover:text-brand-400 transition-colors"
          aria-label={t.testimonials.linkedinOf(name)}
        >
          <LinkedinIcon size={14} />
        </a>
      )}
    </figure>
  );
}

function TestimonialModal({ testimonial, onClose, onNext, onPrev }: {
  testimonial: Testimonial;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const { lang, t } = useLang();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.testimonials.testimonialOf(testimonial.name)}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-border/50 bg-background p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted transition-colors text-foreground/60 hover:text-foreground"
          aria-label={t.testimonials.close}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-5">
          <Avatar name={testimonial.name} image={testimonial.image} size={56} className="flex w-14 h-14 rounded-full border-2 border-brand-500/30" />
          <div>
            <h3 className="font-semibold text-lg leading-tight">{testimonial.name}</h3>
            <p className="text-sm text-foreground/50 mt-0.5">{[testimonial.relation[lang], testimonial.organization].filter(Boolean).join(" · ")}</p>
            {testimonial.linkedin && (
              <a
                href={testimonial.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-1 items-center gap-1 text-xs text-brand-500 hover:text-brand-400 transition-colors"
              >
                <LinkedinIcon size={14} />
                {t.testimonials.viewLinkedin}
              </a>
            )}
          </div>
        </div>

        <blockquote className="text-sm sm:text-base text-foreground/80 leading-relaxed max-h-[40vh] overflow-y-auto pr-2 scrollbar-thin">
          &ldquo;{testimonial.text[lang]}&rdquo;
        </blockquote>
        {t.testimonials.translated && <p className="mt-3 text-xs italic text-foreground/40">{t.testimonials.translated}</p>}

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
          <button onClick={onPrev} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors">
            <ChevronLeft className="w-4 h-4" />
            {t.testimonials.prev}
          </button>
          <button onClick={onNext} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors">
            {t.testimonials.next}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const half = Math.ceil(testimonials.length / 2);
const columns = [
  { items: testimonials.slice(0, half), offset: 0, reverse: false, duration: "[--duration:25s]" },
  { items: testimonials.slice(half), offset: half, reverse: true, duration: "[--duration:20s]" },
];

export function Testimonials({ className }: { className?: string }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { unlock } = useAchievements();
  const { t } = useLang();
  useEffect(() => {
    if (selectedIndex !== null) unlock("depoimento");
  }, [selectedIndex, unlock]);

  const close = useCallback(() => setSelectedIndex(null), []);
  const goNext = useCallback(() => setSelectedIndex((i) => (i === null ? null : (i + 1) % testimonials.length)), []);
  const goPrev = useCallback(() => setSelectedIndex((i) => (i === null ? null : (i - 1 + testimonials.length) % testimonials.length)), []);

  return (
    <div className={className}>
      <h3 className="sr-only">{t.testimonials.heading}</h3>
      <div className="relative flex h-[520px] md:absolute md:inset-0 md:h-auto flex-row justify-center gap-3 overflow-hidden rounded-2xl">
        {columns.map((col, c) => (
          <Marquee key={c} pauseOnHover vertical reverse={col.reverse} className={`flex-1 ${col.duration}`}>
            {col.items.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} onOpen={() => setSelectedIndex(col.offset + i)} />
            ))}
          </Marquee>
        ))}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-background to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-background to-transparent" />
      </div>

      {selectedIndex !== null && (
        <TestimonialModal testimonial={testimonials[selectedIndex]} onClose={close} onNext={goNext} onPrev={goPrev} />
      )}
    </div>
  );
}
