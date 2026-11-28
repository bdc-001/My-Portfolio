import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { HERO_BUILDS } from "../constants";
import { EASE, prefersReducedMotion } from "../lib/motion";

const CYCLE_MS = 7000;
const TYPE_MS = 28;
const STATUS = ["Researching", "In progress", "Shipped"];
const BUILD_FILL = [0, 62, 100];
const PATH = { Convin: "~/convin", "Side build": "~/side-builds" };
const NUMERIC = /^([−-]?)(\d+)(.*)$/;

const Typed = ({ text, still }) => {
  const [count, setCount] = useState(still ? text.length : 0);

  useEffect(() => {
    if (still) return undefined;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) clearInterval(id);
    }, TYPE_MS);
    return () => clearInterval(id);
  }, [text, still]);

  return (
    <>
      {text.slice(0, count)}
      <span className="ml-0.5 inline-block h-[1.05em] w-[0.45em] translate-y-[0.18em] animate-blink bg-accent/80" aria-hidden />
    </>
  );
};

const CountUp = ({ value, delay, still }) => {
  const match = value.match(NUMERIC);
  const [shown, setShown] = useState(still || !match ? value : `${match[1]}0${match[3]}`);

  useEffect(() => {
    const parts = value.match(NUMERIC);
    if (still || !parts) return undefined;
    const [, sign, digits, suffix] = parts;
    let frame = 0;
    let start;
    const tick = (t) => {
      start ??= t;
      const k = Math.min((t - start) / 900, 1);
      setShown(`${sign}${Math.round(Number(digits) * (1 - (1 - k) ** 3))}${suffix}`);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [value, delay, still]);

  return <span className="tabular-nums">{shown}</span>;
};

const Node = ({ state }) => (
  <span className="relative z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-ink">
    {state === "done" && (
      <span className="flex h-full w-full items-center justify-center rounded-full bg-accent text-ink">
        <FiCheck className="h-3 w-3" strokeWidth={3} />
      </span>
    )}
    {state === "active" && (
      <>
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
        <span className="h-full w-full rounded-full ring-[1.5px] ring-inset ring-accent" />
        <span className="absolute h-1.5 w-1.5 rounded-full bg-accent" />
      </>
    )}
    {state === "queued" && <span className="h-full w-full rounded-full ring-1 ring-inset ring-white/15" />}
  </span>
);

/** One project played through the pipeline: the command, then each stage as it resolves. */
const Run = ({ item, still }) => {
  const command = `ship ${item.id}`;
  const start = still ? 0 : 0.2 + (command.length * TYPE_MS) / 1000;
  const gap = still ? 0 : 0.42;
  const shipped = item.stage === 2;
  const stateOf = (i) => (i < item.stage || shipped ? "done" : i === item.stage ? "active" : "queued");
  const meta = { done: "done", active: "running", queued: "queued" };

  const steps = [
    { label: "discover", text: item.problem },
    { label: "build", text: item.build, fill: BUILD_FILL[item.stage] },
    { label: "ship", text: shipped ? "Live in production, and measured." : "Waiting on the build." },
  ];

  return (
    <>
      <p className="truncate font-mono text-[12px] text-neutral-400">
        <span className="text-neutral-600">{PATH[item.source] ?? "~"}</span> <span className="text-accent">$</span>{" "}
        <span className="text-bone">
          <Typed text={command} still={still} />
        </span>
      </p>

      <ol className="relative mt-4 space-y-3">
        <span className="absolute bottom-3 left-[8.5px] top-3 w-px bg-white/10" aria-hidden />
        <motion.span
          className="absolute left-[8.5px] top-3 w-px origin-top bg-accent"
          style={{ height: "calc(100% - 1.5rem)" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: shipped ? 1 : item.stage / 2 }}
          transition={{ duration: still ? 0 : 0.5 + gap * item.stage, delay: start, ease: EASE }}
          aria-hidden
        />
        {steps.map((step, i) => {
          const state = stateOf(i);
          return (
            <motion.li
              key={step.label}
              initial={still ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: start + i * gap, ease: EASE }}
              className="flex gap-3"
            >
              <Node state={state} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3 font-mono text-[10.5px] uppercase tracking-label">
                  <span className={state === "queued" ? "text-neutral-600" : "text-neutral-300"}>{step.label}</span>
                  <span className={state === "active" ? "text-accent" : "text-neutral-600"}>{meta[state]}</span>
                </div>
                <p
                  className={`mt-1 line-clamp-2 text-[13px] leading-snug ${
                    state === "queued" ? "text-neutral-600" : "text-neutral-200"
                  }`}
                >
                  {step.text}
                </p>
                {step.fill !== undefined && (
                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.span
                        className="absolute inset-y-0 left-0 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.7)]"
                        initial={{ width: still ? `${step.fill}%` : "0%" }}
                        animate={{ width: `${step.fill}%` }}
                        transition={{ duration: 1.1, delay: start + i * gap + 0.15, ease: EASE }}
                      />
                    </span>
                    <span className="w-8 text-right font-mono text-[10.5px] tabular-nums text-neutral-500">{step.fill}%</span>
                  </div>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>

      <motion.div
        initial={still ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: start + gap * 3, ease: EASE }}
        className="mt-5 flex items-end justify-between gap-4 rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-inset ring-white/[0.07]"
      >
        <div className="min-w-0">
          <p className={`display text-[2.2rem] leading-none ${shipped ? "text-accent" : "text-bone"}`}>
            <CountUp value={item.outcome.value} delay={start + gap * 3} still={still} />
          </p>
          <p className="mt-1.5 truncate text-[12px] text-neutral-400">{item.outcome.label}</p>
        </div>
        <Link
          to={item.href}
          className="group flex shrink-0 items-center gap-1 text-[12px] text-neutral-300 transition-colors hover:text-bone"
        >
          Read the build
          <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </motion.div>
    </>
  );
};

/** The hero's live ship log: real projects, each replayed from problem to the number it moved. */
const ShipConsole = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still] = useState(prefersReducedMotion);
  const item = HERO_BUILDS[active];
  const advance = () => setActive((index) => (index + 1) % HERO_BUILDS.length);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-[16px] bg-white/[0.045] p-2 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-inset ring-white/[0.14] backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="flex items-center justify-between px-3 pb-2.5 pt-1.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <span className="font-mono text-[11px] text-neutral-400">ship.log</span>
        <span className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-label text-neutral-400">
          <span className="relative flex h-1.5 w-1.5" aria-hidden>
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Live
        </span>
      </div>

      <div className="rounded-[12px] bg-ink/55 p-4 ring-1 ring-inset ring-white/[0.07] sm:p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-label text-neutral-500">
          <span>
            {item.source} · <span className={item.stage === 2 ? "text-accent" : "text-neutral-300"}>{STATUS[item.stage]}</span>
          </span>
          <span className="tabular-nums">
            {String(active + 1).padStart(2, "0")}/{String(HERO_BUILDS.length).padStart(2, "0")}
          </span>
        </div>
        <p className="mt-1.5 text-[17px] font-medium text-bone">{item.title}</p>

        <div className="mt-4 min-h-[262px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.id}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
            >
              <Run item={item} still={still} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label="Projects">
        {HERO_BUILDS.map((build, i) => {
          const current = i === active;
          return (
            <button
              key={build.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={current}
              className={`relative overflow-hidden rounded-lg px-2.5 py-2 text-left transition-colors duration-300 ${
                current ? "bg-white/[0.08] ring-1 ring-inset ring-white/20" : "hover:bg-white/[0.04]"
              }`}
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    build.stage === 2 ? "bg-accent" : build.stage === 1 ? "bg-accent/50" : "bg-neutral-600"
                  }`}
                  aria-hidden
                />
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`mt-1 block truncate text-[11.5px] ${current ? "text-bone" : "text-neutral-400"}`}>
                {build.title}
              </span>
              {current && !still && (
                <span
                  key={active}
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left animate-fill-x bg-accent"
                  style={{ animationDuration: `${CYCLE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={advance}
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ShipConsole;
