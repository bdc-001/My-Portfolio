import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiCopy, FiMail, FiX } from "react-icons/fi";
import { CONTACT } from "../constants";
import { getPost } from "../lib/posts";
import { pitchBody, pitchMailto } from "../lib/contribute";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import SplitReveal from "../components/motion/SplitReveal";

const WANTED = [
  ["AI at your actual desk", "What changed in your week, your team or your hiring. One workplace, told honestly, beats a forecast."],
  ["A product call that went wrong", "The launch that flopped, the metric that lied, the customer who proved you wrong. And what you changed."],
  ["A career turn", "A switch, a layoff, a first job, a drop year. The version you wish someone had told you."],
  ["Numbers with a source", "If you quote a percentage, link where it came from and say what it actually counts."],
];

const SKIP = [
  "Listicles anyone could write without having done the work",
  "Unedited AI drafts. Use the tools, but the judgement has to be yours",
  "Product launches or promotion dressed up as an essay",
];

const STEPS = [
  ["Pitch in five lines", "Working title, the idea in a sentence, why you, and a link to something you wrote. No full draft needed."],
  ["I read every pitch", "If it fits, I reply with what I'd want the essay to answer. If it doesn't, I'll tell you why."],
  ["We edit together", "One or two rounds on a shared doc. It goes live with your name, your photo and a link to you."],
];

const FIELDS = [
  { id: "name", label: "Your name", placeholder: "Priya Sharma", required: true },
  { id: "title", label: "Working title", placeholder: "What AI did to my first month as an analyst", required: true },
  { id: "angle", label: "The idea in one line", placeholder: "The draft got faster. Learning the job got harder.", required: true, area: true },
  { id: "why", label: "Why you're the one to write it", placeholder: "Two years in credit ops at a lender in Pune; I trained the team on our first model.", area: true },
  { id: "link", label: "Something you've written (optional)", placeholder: "LinkedIn post, blog, Substack…", type: "url" },
];

const EMPTY = { name: "", title: "", angle: "", why: "", link: "" };

const inputClass =
  "w-full rounded-[10px] bg-white/[0.04] px-4 py-3 text-[15px] text-bone ring-1 ring-inset ring-white/10 transition-shadow placeholder:text-neutral-600 focus:outline-none focus:ring-accent/60";

const PitchBuilder = () => {
  const [pitch, setPitch] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const ready = pitch.name.trim() && pitch.title.trim() && pitch.angle.trim();

  const update = (id) => (event) => setPitch((current) => ({ ...current, [id]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!ready) return;
    window.location.href = pitchMailto(pitch);
    setSent(true);
  };

  const copyPitch = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${CONTACT.email}\nSubject: Contributor pitch: ${pitch.title.trim()}\n\n${pitchBody(pitch)}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  if (sent) {
    return (
      <div className="card p-7 md:p-10" role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-ink">
          <FiCheck className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="display mt-6 text-3xl">Your email is ready to send.</h3>
        <p className="mt-3 max-w-md text-pretty leading-relaxed text-neutral-400">
          Your mail app should have opened with the pitch filled in. Hit send and it lands in my inbox. If nothing opened,
          copy the pitch and send it to <span className="text-bone">{CONTACT.email}</span>.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={copyPitch} className="btn-ghost">
            {copied ? <FiCheck className="h-4 w-4 text-accent" aria-hidden /> : <FiCopy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy my pitch"}
          </button>
          <button type="button" onClick={() => setSent(false)} className="btn-ghost">
            <FiX className="h-4 w-4" aria-hidden />
            Edit pitch
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 md:p-9" noValidate>
      <p className="label text-neutral-400">Pitch builder</p>
      <h3 className="display mt-3 text-3xl">Five lines. Two minutes.</h3>
      <p className="mt-2 text-sm text-neutral-500">This opens your own mail app with the pitch written. Nothing is stored here.</p>

      <div className="mt-8 space-y-5">
        {FIELDS.map(({ id, label, placeholder, required, area, type }) => (
          <label key={id} className="block">
            <span className="mb-2 flex items-center gap-2 text-sm text-neutral-300">
              {label}
              {required && <span className="text-accent" aria-hidden>*</span>}
            </span>
            {area ? (
              <textarea
                rows={2}
                value={pitch[id]}
                onChange={update(id)}
                placeholder={placeholder}
                required={required}
                className={`${inputClass} resize-y`}
              />
            ) : (
              <input
                type={type ?? "text"}
                value={pitch[id]}
                onChange={update(id)}
                placeholder={placeholder}
                required={required}
                className={inputClass}
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={!ready} className="btn-primary disabled:pointer-events-none disabled:opacity-40">
          <FiMail className="h-4 w-4" aria-hidden />
          Write my email
        </button>
        <p className="text-xs text-neutral-500">{ready ? `Goes to ${CONTACT.email}` : "Name, title and the one-line idea are enough."}</p>
      </div>
    </form>
  );
};

const Contribute = () => (
  <>
    <SEO
      title="Write for Keep Hustling: Become a Contributor"
      description="Pitch a guest essay on AI, product or careers for Keep Hustling, Arsalaan Mohammed's blog. Real numbers, real mistakes, your byline. Five-line pitch by email."
    />

    <section className="relative isolate overflow-hidden">
      <div className="aurora pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="container-site pt-36 md:pt-44">
        <Reveal y={0}>
          <Link to="/blog" className="group inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-bone">
            <FiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to the blog
          </Link>
        </Reveal>
        <p className="label mt-10 text-neutral-400">Write for Keep Hustling</p>
        <SplitReveal
          as="h1"
          trigger="load"
          delay={0.1}
          className="display mt-4 max-w-[14em] text-pretty text-[clamp(2.6rem,6vw,5rem)] leading-[1.0]"
        >
          Want to be a contributor? <span className="text-neutral-500">Bring the story only you can tell.</span>
        </SplitReveal>
        <Reveal as="p" delay={0.3} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-neutral-400">
          This blog started as my notes on AI, product and the long way round. The best questions I get come from
          people living a different version of the same story. If that is you, write it here, with your name on it.
        </Reveal>
      </div>
    </section>

    <section className="container-site grid gap-14 pb-24 pt-16 md:pb-32 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <Reveal>
          <h2 className="display text-3xl md:text-4xl">What I&apos;m looking for</h2>
          <ul className="mt-7 space-y-6">
            {WANTED.map(([title, text]) => (
              <li key={title} className="border-l border-accent/50 pl-5">
                <p className="text-bone">{title}</p>
                <p className="mt-1.5 text-pretty leading-relaxed text-neutral-400">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="display text-3xl md:text-4xl">What I won&apos;t publish</h2>
          <ul className="mt-6 space-y-3">
            {SKIP.map((item) => (
              <li key={item} className="flex gap-3 text-pretty leading-relaxed text-neutral-400">
                <FiX className="mt-1 h-4 w-4 shrink-0 text-neutral-600" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="display text-3xl md:text-4xl">How it works</h2>
          <ol className="mt-7 space-y-6">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="flex gap-5">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-bone">{title}</span>
                  <span className="mt-1.5 block text-pretty leading-relaxed text-neutral-400">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          {getPost("what-ai-changes-for-each-income-group") && (
            <p className="mt-10 text-pretty text-sm leading-relaxed text-neutral-500">
              Want a feel for the house style? Read{" "}
              <Link
                to="/blog/what-ai-changes-for-each-income-group"
                className="text-bone underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
              >
                {getPost("what-ai-changes-for-each-income-group").title}
              </Link>
              .
            </p>
          )}
        </Reveal>
      </div>

      <div className="lg:col-span-6">
        <Reveal className="lg:sticky lg:top-28">
          <PitchBuilder />
        </Reveal>
      </div>
    </section>
  </>
);

export default Contribute;
