import { useEffect, useState } from "react";
import { NOW } from "../constants";
import GlowCard from "./motion/GlowCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const BangaloreClock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
      <span className="sr-only">Local time in Bangalore:</span>
      <time className="text-[13px] tabular-nums text-neutral-300" dateTime={now.toISOString()}>
        {clockFormat.format(now)}
      </time>
      <span className="hidden sm:inline">IST, Bangalore</span>
    </span>
  );
};

const Now = () => (
  <section id="now" className="container-site scroll-mt-24 py-16 md:py-24">
    <SectionHeader
      index="02"
      label="Now"
      meta={<BangaloreClock />}
      title={
        <>
          What I&apos;m up to <span className="text-neutral-500">these days.</span>
        </>
      }
      description="A snapshot of where my time goes right now. Updated whenever it changes."
      className="mb-10"
    />

    <div className="grid gap-3 md:grid-cols-3">
      {NOW.map((item, i) => (
        <Reveal key={item.label} delay={0.08 * i}>
          <GlowCard className="flex h-full flex-col p-6 md:p-7">
            <h3 className="text-sm text-neutral-500">{item.label}</h3>
            <p className="mt-5 text-pretty text-lg leading-snug text-bone">{item.text}</p>
          </GlowCard>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Now;
