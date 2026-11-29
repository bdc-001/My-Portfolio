import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { FaLinkedinIn, FaQuoteRight } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { RECOMMENDATIONS_URL, TESTIMONIALS } from "../constants";
import { prefersReducedMotion } from "../lib/motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./motion/GlowCard";

const ROTATE_MS = 9000;

const Quote = ({ text, highlight }) => {
  const at = text.indexOf(highlight);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-gradient-to-r from-periwinkle via-violet to-coral bg-clip-text font-medium text-transparent">
        {highlight}
      </mark>
      {text.slice(at + highlight.length)}
    </>
  );
};

const Avatar = ({ src, name, className = "" }) => (
  <img
    src={src}
    alt={name}
    width={100}
    height={100}
    loading="lazy"
    decoding="async"
    className={`shrink-0 rounded-full object-cover ring-1 ring-white/15 ${className}`}
  />
);

const Testimonials = () => {
  const root = useRef(null);
  const inView = useInView(root, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const autoplay = inView && !held && !prefersReducedMotion();

  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" ref={root} className="container-site py-20 md:py-28">
      <SectionHeader
        meta="Recommendations"
        title={
          <>
            From people <span className="text-neutral-500">I&apos;ve worked with.</span>
          </>
        }
        description="Recommendations from managers and senior colleagues, in their own words, from LinkedIn."
        action={
          <a
            href={RECOMMENDATIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-bone transition-colors hover:text-accent"
          >
            <FaLinkedinIn aria-hidden />
            See all on LinkedIn
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        }
      />

      <div
        className="grid gap-4 lg:grid-cols-12 lg:gap-5"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      >
        <GlowCard className="relative grid overflow-hidden p-7 md:p-10 lg:col-span-8">
          <FaQuoteRight
            aria-hidden
            className="pointer-events-none absolute right-6 top-6 h-20 w-20 text-accent/10 md:right-10 md:top-8 md:h-28 md:w-28"
          />

          {/* Every quote shares one grid cell, so the card always fits the longest and never jumps. */}
          {TESTIMONIALS.map((t, i) => {
            const on = i === active;
            return (
              <figure
                key={t.author}
                aria-hidden={!on}
                className={`relative flex flex-col justify-between gap-10 transition-[opacity,transform,visibility] duration-500 ease-out [grid-area:1/1] ${
                  on ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                }`}
              >
                <blockquote className="text-pretty text-[1.05rem] leading-[1.75] text-neutral-400 md:text-[1.2rem]">
                  &ldquo;
                  <Quote text={t.text} highlight={t.highlight} />
                  &rdquo;
                </blockquote>

                <figcaption className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <Avatar src={t.photo} name={t.author} className="h-14 w-14" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium text-bone">
                      {t.author}
                      <FaLinkedinIn className="h-3.5 w-3.5 text-[#0a66c2]" aria-label="LinkedIn recommendation" />
                    </span>
                    <span className="block text-sm text-neutral-400">{t.role}</span>
                    <span className="block text-sm text-neutral-500 sm:hidden">
                      {t.relation} · {t.date}
                    </span>
                  </span>
                  <span className="hidden text-right text-sm text-neutral-500 sm:block">
                    <span className="block">{t.relation}</span>
                    <span className="block">{t.date}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </GlowCard>

        <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1" aria-label="Choose a recommendation">
          {TESTIMONIALS.map((t, i) => {
            const on = i === active;
            return (
              <li key={t.author}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setHeld(true);
                  }}
                  aria-pressed={on}
                  className={`relative flex h-full w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-colors md:p-5 ${
                    on
                      ? "border-accent/40 bg-ink-800/90 shadow-[0_0_40px_-12px_rgb(var(--accent)/0.6)]"
                      : "border-white/10 bg-ink-800/70 hover:border-white/20 hover:bg-ink-800/90"
                  } backdrop-blur-md`}
                >
                  <Avatar
                    src={t.photo}
                    name=""
                    className={`h-12 w-12 transition ${on ? "ring-2 ring-accent/70" : "opacity-70 grayscale"}`}
                  />
                  <span className="min-w-0">
                    <span className={`block truncate text-sm font-medium ${on ? "text-bone" : "text-neutral-400"}`}>
                      {t.author}
                    </span>
                    <span className="block truncate text-xs text-neutral-500">{t.role}</span>
                    <span className="mt-1 block truncate text-xs text-neutral-600">
                      {t.relation} · {t.date}
                    </span>
                  </span>
                  {on && (
                    <span
                      aria-hidden
                      onAnimationEnd={next}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-fill-x bg-accent"
                      style={{ animationDuration: `${ROTATE_MS}ms`, animationPlayState: autoplay ? "running" : "paused" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
