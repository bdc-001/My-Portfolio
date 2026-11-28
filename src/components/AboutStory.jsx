import { ABOUT_FACTS, ABOUT_PARAGRAPHS, ABOUT_STATS } from "../constants";
import portrait from "../assets/portrait-640.webp";
import ScrollLitText from "./motion/ScrollLitText";
import GlowCard from "./motion/GlowCard";
import CountUp from "./motion/CountUp";
import Reveal from "./Reveal";

const Portrait = () => (
  <figure className="group relative overflow-hidden rounded-card bg-ink-800 ring-1 ring-white/10">
    <img
      src={portrait}
      alt="Arsalaan Mohammed in the studio"
      className="aspect-[4/5] w-full object-cover object-[50%_20%] transition-transform duration-700 ease-expo group-hover:scale-[1.02]"
      loading="lazy"
      decoding="async"
      width="640"
      height="800"
    />
  </figure>
);

const AboutStory = () => {
  const [lead, ...rest] = ABOUT_PARAGRAPHS;

  return (
    <section className="container-site relative border-t border-white/10 pb-12 pt-16 md:pb-16 md:pt-20" aria-labelledby="about-heading">
      <h2 id="about-heading" className="sr-only">
        About Arsalaan
      </h2>
      <ScrollLitText className="display max-w-5xl text-pretty text-[clamp(1.7rem,3.5vw,2.85rem)] leading-[1.28] tracking-[-0.02em]">
        {lead}
      </ScrollLitText>

      <div className="mt-20 grid gap-14 md:mt-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm lg:sticky lg:top-28 lg:mx-0 lg:max-w-[340px]">
            <Reveal>
              <Portrait />
            </Reveal>
            <Reveal as="dl" delay={0.1} className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                  <dt className="text-neutral-500">{fact.label}</dt>
                  <dd className="text-right text-neutral-200">{fact.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <div className="space-y-7">
            {rest.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={i * 0.05} className="text-pretty text-lg leading-[1.75] text-neutral-300 md:text-xl md:leading-[1.7]">
                {paragraph}
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3">
            {ABOUT_STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={0.06 * i}>
                <GlowCard className="flex h-full flex-col-reverse justify-between gap-6 p-6 md:p-7">
                  <p className="text-sm leading-snug text-neutral-500">{stat.label}</p>
                  <p className="display text-[2.6rem] leading-none md:text-[3.25rem]">
                    <CountUp value={stat.value} />
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
