import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "../lib/motion";
import Reveal from "./Reveal";
import onStage from "../assets/on-stage.webp";

/** Full-width photo moment: the frame opens and the room settles into place as you scroll. */
const OnStage = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scrub = { trigger: root.current, start: "top 90%", end: "center 55%", scrub: 0.6 };
        gsap.fromTo(
          "[data-stage-frame]",
          { clipPath: "inset(8% 14% 8% 14% round 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none", scrollTrigger: scrub }
        );
        gsap.fromTo("[data-stage-img]", { scale: 1.22 }, { scale: 1.04, ease: "none", scrollTrigger: scrub });
        gsap.fromTo(
          "[data-stage-img]",
          { yPercent: 0 },
          { yPercent: -3, ease: "none", scrollTrigger: { trigger: root.current, start: "center 55%", end: "bottom top", scrub: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="container-site py-10 md:py-16" aria-label="On stage at IIT (ISM) Dhanbad">
      <figure data-stage-frame className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-ink-800 sm:aspect-[16/9]">
        <img
          data-stage-img
          src={onStage}
          alt="Arsalaan on stage, facing a packed auditorium of students at IIT (ISM) Dhanbad"
          className="absolute inset-0 h-full w-full object-cover object-[50%_40%] will-change-transform"
          loading="lazy"
          decoding="async"
          width="1024"
          height="682"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/75 to-transparent" aria-hidden />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between md:p-10">
          <Reveal>
            <p className="label !text-neutral-300">IIT (ISM) Dhanbad</p>
            <p className="display mt-3 max-w-xl text-balance text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.1]">
              A full room, <span className="text-neutral-400">and one idea worth their hour.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1} as="p" className="max-w-xs text-pretty text-sm leading-relaxed text-neutral-400 sm:text-right">
            As Overall Coordinator of the Product Management Club, I helped build a 500+ strong product community, mentored by 50+ industry experts and alumni.
            <span className="mt-2 block text-xs text-neutral-600">Photo: ISM FotoFreaks</span>
          </Reveal>
        </figcaption>
      </figure>
    </section>
  );
};

export default OnStage;
