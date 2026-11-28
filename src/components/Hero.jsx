import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { HERO_PROOF, PROFILE } from "../constants";
import { hasFinePointer, MOTION_OK, gsap, ScrollTrigger, SplitText, useGSAP } from "../lib/motion";
import { stage } from "../lib/stage";
import Magnetic from "./motion/Magnetic";
import ShipConsole from "./ShipConsole";

const Hero = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      // The stage shows the roadmap only while the hero is on screen.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom 20%",
        onToggle: (self) => stage.setMode(self.isActive ? "roadmap" : "drift"),
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        SplitText.create("[data-hero-h1]", {
          type: "words,chars",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              rotationX: -85,
              yPercent: 45,
              z: -60,
              transformPerspective: 700,
              transformOrigin: "50% 100% -24px",
              duration: 1.5,
              ease: "expo.out",
              stagger: 0.012,
              delay: 0.05,
            }),
        });
        gsap.from("[data-hero-deck], [data-hero-label]", { y: 36, duration: 1.6, ease: "power3.out", delay: 0.35 });
        gsap.from("[data-hero-float-visual]", {
          y: 90,
          rotationX: 28,
          rotationY: -18,
          scale: 0.92,
          transformPerspective: 1000,
          duration: 2,
          delay: 0.2,
          ease: "expo.out",
        });
      });

      // Desktop holds the frame while the camera flies into the ring. Phone lets the layers drift.
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=90%",
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              onUpdate: (self) => stage.setProgress(self.progress),
            },
          })
          .to("[data-hero-title]", { y: -90, rotationX: 22, transformPerspective: 1100, transformOrigin: "50% 100%", ease: "none" }, 0)
          .to("[data-hero-deck]", { y: 30, autoAlpha: 0.2, ease: "none" }, 0)
          .to("[data-hero-visual]", { y: 70, z: -200, rotationX: -12, transformPerspective: 1100, ease: "none" }, 0);

        if (!hasFinePointer()) return undefined;

        const onMove = (event) => {
          const dx = event.clientX / window.innerWidth - 0.5;
          const dy = event.clientY / window.innerHeight - 0.5;
          gsap.to("[data-hero-float-visual]", {
            x: dx * 30,
            y: dy * 18,
            rotateY: dx * -14,
            rotateX: dy * 10,
            transformPerspective: 900,
            duration: 1.2,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to("[data-hero-float-copy]", {
            x: dx * -18,
            y: dy * -10,
            duration: 1.35,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });

      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
              onUpdate: (self) => stage.setProgress(self.progress * 0.6),
            },
          })
          .to("[data-hero-title]", { y: -36, ease: "none" }, 0)
          .to("[data-hero-visual]", { y: 40, ease: "none" }, 0);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden" aria-label="Introduction">

      <div
        data-hero-stage
        className="container-site grid items-center gap-16 pb-20 pt-32 md:pt-40 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-28"
      >
        <div data-hero-float-copy className="relative z-10 will-change-transform lg:col-span-7">
          <div data-hero-title>
            <p data-hero-label className="label flex items-center gap-2.5">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              {PROFILE.role}, {PROFILE.company} · Bangalore
            </p>

            <h1 data-hero-h1 className="display mt-7 text-balance text-[clamp(2.4rem,4.2vw,3.6rem)]">
              I&apos;m Arsalaan. I build AI products <span className="text-neutral-500">{PROFILE.headline}</span>
            </h1>
          </div>

          <div data-hero-deck>
            <p className="mt-8 max-w-lg text-pretty text-lg leading-relaxed text-neutral-400">{PROFILE.tagline}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <Link to="/work" className="btn-primary group !px-6 !py-3">
                  See what I&apos;ve shipped
                  <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <Link to="/blog" className="btn-ghost !px-6 !py-3">
                Read the build notes
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/[0.08] pt-6">
              {HERO_PROOF.map((proof, i) => (
                <div key={proof.label} className={i ? "border-l border-white/[0.08] pl-5" : "pr-5"}>
                  <dt className="sr-only">{proof.label}</dt>
                  <dd className="display text-[1.75rem] leading-none text-bone">{proof.value}</dd>
                  <dd className="mt-2 font-mono text-[10.5px] uppercase tracking-label text-neutral-500">{proof.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-hero-visual className="relative w-full max-w-[500px] justify-self-center will-change-transform lg:col-span-5 lg:justify-self-end">
          <div data-hero-float-visual>
            <ShipConsole />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
