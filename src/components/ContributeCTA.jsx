import { Link } from "react-router-dom";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { PITCH_MAILTO } from "../lib/contribute";

/** "Write for Keep Hustling" invite; `compact` stacks it for the narrow article column. */
const ContributeCTA = ({ compact = false, className = "" }) => (
  <section
    className={`card relative isolate overflow-hidden ${compact ? "p-7 md:p-8" : "p-7 md:p-10"} ${className}`}
    aria-label="Write for Keep Hustling"
  >
    <div
      className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.22),transparent_65%)]"
      aria-hidden
    />
    <div className={compact ? "" : "grid gap-8 md:grid-cols-12 md:items-end"}>
      <div className={compact ? "" : "md:col-span-8"}>
        <p className="label text-neutral-400">Write for Keep Hustling</p>
        <h2
          className={`display mt-3 text-balance leading-[1.06] ${
            compact ? "text-[clamp(1.7rem,3vw,2.2rem)]" : "text-[clamp(1.9rem,3.6vw,2.8rem)]"
          }`}
        >
          Want to be a contributor? <span className="text-neutral-500">Send me the story only you can tell.</span>
        </h2>
        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-neutral-400">
          I publish guest essays from operators, builders and students on AI, product and careers. Real numbers,
          real mistakes, your byline. Pitch it in five lines.
        </p>
      </div>
      <div className={`flex flex-wrap gap-3 ${compact ? "mt-7" : "md:col-span-4 md:flex-col md:items-stretch"}`}>
        <Link to="/contribute" className="btn-primary justify-center">
          Pitch an essay
          <FiArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <a href={PITCH_MAILTO} className="btn-ghost justify-center">
          <FiMail className="h-4 w-4" aria-hidden />
          Email me directly
        </a>
      </div>
    </div>
  </section>
);

export default ContributeCTA;
