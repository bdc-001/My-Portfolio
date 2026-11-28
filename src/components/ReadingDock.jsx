import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiChevronUp, FiCornerDownRight, FiX } from "react-icons/fi";
import { EASE, scrollToTarget } from "../lib/motion";
import { countWords, loadReading, minutes, saveReading, WORDS_PER_MINUTE } from "../lib/reading";

const READING_LINE = 0.55;
const SKIM_SPEED = 2600;
const clamp = (value) => Math.min(1, Math.max(0, value));
const pad = (n) => String(n).padStart(2, "0");

/** Splits the post at its h2s; text before the first heading becomes an intro section. */
const useSections = (blocks) =>
  useMemo(() => {
    if (!blocks) return [];
    const sections = [];
    let current = { id: null, text: "Intro", words: 0 };
    blocks.forEach((block) => {
      if (block.type === "h2") {
        if (current.id || current.words > 0) sections.push(current);
        current = { id: block.id, text: block.text, words: 0 };
      } else {
        current.words += countWords(block);
      }
    });
    sections.push(current);
    return sections;
  }, [blocks]);

const measureSections = (sections, body) => {
  const line = window.innerHeight * READING_LINE;
  const rect = body.getBoundingClientRect();
  const starts = sections.map((section) =>
    section.id ? document.getElementById(section.id)?.getBoundingClientRect().top ?? rect.top : rect.top
  );
  return {
    top: rect.top,
    fills: sections.map((_, i) => {
      const end = i + 1 < sections.length ? starts[i + 1] : rect.bottom;
      return clamp((line - starts[i]) / Math.max(end - starts[i], 1));
    }),
  };
};

/**
 * A reading companion for long posts, built on how people actually read:
 * a countdown in minutes (goal gradient), one checkpoint per section (chunking and small wins),
 * the next heading teased near the end of each section (curiosity gap), an outline offered to
 * fast scrollers (skimmers want structure), a resume point (unfinished things pull people back),
 * and a clear finish (people remember endings).
 */
const ReadingDock = ({ post, blocks, bodyRef, next }) => {
  const sections = useSections(blocks);
  const totalWords = useMemo(() => sections.reduce((sum, s) => sum + s.words, 0), [sections]);

  const [view, setView] = useState({ fills: [], index: 0, left: 0, visible: false, progress: 0 });
  const [open, setOpen] = useState(false);
  const [skimming, setSkimming] = useState(false);
  const [finished, setFinished] = useState(false);
  const [resume, setResume] = useState(null);
  const [pulse, setPulse] = useState(-1);

  // The resume point is the furthest the reader got, so scrolling back up to reread doesn't lose it.
  const live = useRef({ progress: 0, furthest: 0, furthestId: null, spent: 0, done: false, prevFills: [], key: "" });
  const resumeRef = useRef(null);
  resumeRef.current = resume;

  // Offer to pick up where the reader stopped last time.
  useEffect(() => {
    if (!sections.length) return;
    const saved = loadReading(post.slug);
    live.current.spent = saved?.spent ?? 0;
    live.current.done = Boolean(saved?.done);
    live.current.furthest = saved?.done ? 0 : saved?.p ?? 0;
    live.current.furthestId = saved?.h ?? null;
    if (saved && !saved.done && saved.p > 0.06 && saved.p < 0.95) {
      const section = sections.find((s) => s.id === saved.h);
      setResume({
        p: saved.p,
        id: saved.h,
        title: section?.text,
        left: minutes(totalWords * (1 - saved.p)),
      });
    }
  }, [post.slug, sections, totalWords]);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body || !sections.length) return undefined;

    let frame = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let speed = 0;
    let fastSince = 0;
    let slowSince = 0;
    // Jumps (resume, contents, links) scroll fast too; only the reader's own input counts as skimming.
    let lastInput = 0;
    const markInput = () => {
      lastInput = performance.now();
    };

    const update = () => {
      frame = 0;
      const now = performance.now();
      const dt = Math.max(now - lastT, 1) / 1000;
      speed = speed * 0.7 + (Math.abs(window.scrollY - lastY) / dt) * 0.3;
      lastY = window.scrollY;
      lastT = now;

      const { top, fills } = measureSections(sections, body);
      const read = sections.reduce((sum, s, i) => sum + s.words * fills[i], 0);
      const progress = totalWords ? read / totalWords : 0;
      const firstOpen = fills.findIndex((fill) => fill < 0.98);
      const index = firstOpen === -1 ? sections.length - 1 : firstOpen;
      const done = firstOpen === -1;

      fills.forEach((fill, i) => {
        if (fill >= 0.98 && (live.current.prevFills[i] ?? 0) < 0.98) setPulse(i);
      });
      live.current.prevFills = fills;
      live.current.progress = progress;
      live.current.index = index;
      if (progress > live.current.furthest) {
        live.current.furthest = progress;
        live.current.furthestId = sections[index]?.id ?? null;
      }

      if (done && !live.current.done) {
        live.current.done = true;
        setFinished(true);
        saveReading(post.slug, { p: 1, done: true, spent: live.current.spent });
      }

      const p = resumeRef.current;
      if (p && progress >= p.p - 0.02) setResume(null);

      if (speed > SKIM_SPEED && now - lastInput < 400 && progress > 0.03 && progress < 0.9) {
        fastSince ||= now;
        if (now - fastSince > 350) setSkimming(true);
      } else fastSince = 0;
      if (speed < 300) {
        slowSince ||= now;
        if (now - slowSince > 2200) setSkimming(false);
      } else slowSince = 0;

      const visible = top < window.innerHeight * 0.75 && !done;
      const left = Math.max(0, Math.ceil((totalWords - read) / WORDS_PER_MINUTE));
      const key = `${fills.map((f) => Math.round(f * 50)).join()}|${index}|${left}|${visible}`;
      if (key !== live.current.key) {
        live.current.key = key;
        setView({ fills, index, left, visible, progress });
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Only count time while the tab is visible and the reader is inside the post.
    const clock = setInterval(() => {
      if (document.hidden || live.current.progress <= 0 || live.current.done) return;
      live.current.spent += 1;
      if (live.current.spent % 3 === 0 && !resumeRef.current) {
        saveReading(post.slug, {
          p: live.current.furthest,
          h: live.current.furthestId,
          spent: live.current.spent,
        });
      }
    }, 1000);

    const inputs = ["wheel", "touchmove", "keydown"];
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    inputs.forEach((type) => window.addEventListener(type, markInput, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(clock);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      inputs.forEach((type) => window.removeEventListener(type, markInput));
    };
  }, [bodyRef, sections, totalWords, post.slug]);

  useEffect(() => {
    if (pulse < 0) return undefined;
    const id = setTimeout(() => setPulse(-1), 1400);
    return () => clearTimeout(id);
  }, [pulse]);

  useEffect(() => {
    if (!finished) return undefined;
    const id = setTimeout(() => setFinished(false), 9000);
    return () => clearTimeout(id);
  }, [finished]);

  if (!sections.length) return null;

  const jump = (section) => {
    const target = section.id ? document.getElementById(section.id) : bodyRef.current;
    if (target) scrollToTarget(target, { offset: -110 });
    setOpen(false);
    setSkimming(false);
  };

  const resumeReading = () => {
    const target = resume?.id && document.getElementById(resume.id);
    if (target) scrollToTarget(target, { offset: -110 });
    else if (bodyRef.current) {
      const body = bodyRef.current;
      const y = body.getBoundingClientRect().top + window.scrollY + body.offsetHeight * resume.p - window.innerHeight * READING_LINE;
      scrollToTarget(y);
    }
    setResume(null);
  };

  const { fills, index, left, visible } = view;
  const current = sections[index];
  const upcoming = sections[index + 1];
  const teaseNext = upcoming && (fills[index] ?? 0) > 0.72;
  const doneCount = fills.filter((fill) => fill >= 0.98).length;
  const expanded = open || skimming;
  const spentMinutes = Math.max(1, Math.round(live.current.spent / 60));

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 md:bottom-6">
      <AnimatePresence mode="wait">
        {resume && (
          <motion.div
            key="resume"
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="pointer-events-auto flex w-full max-w-[560px] items-center gap-4 rounded-2xl bg-ink/75 p-3 pl-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 backdrop-blur-xl"
            role="status"
          >
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-label text-accent">
                {Math.round(resume.p * 100)}% read · {resume.left} min left
              </p>
              <p className="mt-1 truncate text-sm text-bone">
                Pick up where you left off{resume.title ? `: ${resume.title}` : ""}
              </p>
            </div>
            <button type="button" onClick={resumeReading} className="btn-primary shrink-0 !px-4 !py-2">
              Resume
              <FiCornerDownRight className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                live.current.furthest = 0;
                live.current.furthestId = null;
                setResume(null);
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-bone"
              aria-label="Start from the top"
            >
              <FiX className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {!resume && finished && (
          <motion.div
            key="finished"
            initial={{ y: 30, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pointer-events-auto relative w-full max-w-[560px] overflow-hidden rounded-2xl bg-ink/80 p-5 shadow-[0_30px_80px_-20px_rgb(var(--accent)/0.45)] ring-1 ring-inset ring-accent/40 backdrop-blur-xl"
            role="status"
          >
            <motion.span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_0%_0%,rgb(var(--accent)/0.25),transparent_60%)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              aria-hidden
            />
            <div className="relative flex items-start gap-4">
              <motion.span
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.15 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink"
                aria-hidden
              >
                <FiCheck className="h-5 w-5" />
              </motion.span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] uppercase tracking-label text-accent">
                  Shipped · {sections.length}/{sections.length} sections · {spentMinutes} min
                </p>
                <p className="mt-1 text-[15px] text-bone">You read all {totalWords.toLocaleString()} words. Thanks for staying.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = document.getElementById("verdict-heading");
                      if (target) scrollToTarget(target, { offset: -160 });
                      setFinished(false);
                    }}
                    className="btn-ghost !px-4 !py-2"
                  >
                    Leave a verdict
                  </button>
                  {next && (
                    <Link to={`/blog/${next.slug}`} className="btn-primary group !px-4 !py-2">
                      <span className="max-w-[14rem] truncate">Next: {next.title}</span>
                      <FiArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFinished(false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-bone"
                aria-label="Dismiss"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {!resume && !finished && visible && (
          <motion.nav
            key="dock"
            aria-label="Reading progress"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="pointer-events-auto w-full max-w-[560px] overflow-hidden rounded-2xl bg-ink/75 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 backdrop-blur-xl"
          >
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  key="outline"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div className="max-h-[50vh] overflow-y-auto border-b border-white/[0.07] px-2 pb-2 pt-3" data-lenis-prevent>
                    <p className="px-3 pb-2 font-mono text-[11px] uppercase tracking-label text-neutral-500">
                      {skimming && !open ? "Skimming? Jump to the part you need" : "Sections"}
                    </p>
                    <ol>
                      {sections.map((section, i) => {
                        const done = (fills[i] ?? 0) >= 0.98;
                        const here = i === index;
                        return (
                          <li key={section.id ?? "intro"}>
                            <button
                              type="button"
                              onClick={() => jump(section)}
                              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                                here ? "bg-white/[0.06] text-bone" : "text-neutral-400 hover:bg-white/[0.04] hover:text-bone"
                              }`}
                            >
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                                  done ? "bg-accent text-ink" : here ? "ring-1 ring-accent text-accent" : "ring-1 ring-white/15 text-neutral-500"
                                }`}
                              >
                                {done ? <FiCheck className="h-3 w-3" aria-label="Read" /> : i + 1}
                              </span>
                              <span className="min-w-0 flex-1 truncate">{section.text}</span>
                              <span className="shrink-0 font-mono text-[11px] text-neutral-500">{minutes(section.words)} min</span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                setOpen((value) => !(value || skimming));
                setSkimming(false);
              }}
              aria-expanded={expanded}
              className="flex w-full items-center gap-3 px-4 pb-2.5 pt-3 text-left"
            >
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-accent">
                {pad(index + 1)}/{pad(sections.length)}
              </span>
              <span className="relative h-5 min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={teaseNext ? `next-${index}` : `now-${index}`}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0 truncate text-sm"
                  >
                    {teaseNext ? (
                      <>
                        <span className="text-neutral-500">Up next </span>
                        <span className="text-bone">{upcoming.text}</span>
                      </>
                    ) : (
                      <span className="text-bone">{current.text}</span>
                    )}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-neutral-400">
                {left <= 0 ? "almost done" : `${left} min left`}
              </span>
              <FiChevronUp
                className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-300 ${expanded ? "" : "rotate-180"}`}
                aria-hidden
              />
            </button>

            <div className="flex gap-1 px-4 pb-3.5" aria-hidden>
              {sections.map((section, i) => {
                const fill = fills[i] ?? 0;
                return (
                  <span
                    key={section.id ?? "intro"}
                    className="relative h-1 overflow-hidden rounded-full bg-white/10"
                    style={{ flexGrow: Math.max(section.words, 60) }}
                  >
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-300 ease-out"
                      style={{ width: `${fill * 100}%` }}
                    />
                    {pulse === i && (
                      <motion.span
                        className="absolute inset-0 rounded-full bg-white"
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: EASE }}
                      />
                    )}
                  </span>
                );
              })}
            </div>
            <span className="sr-only" aria-live="polite">
              {doneCount > 0 ? `${doneCount} of ${sections.length} sections read` : ""}
            </span>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReadingDock;
