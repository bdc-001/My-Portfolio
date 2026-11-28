import SplitReveal from "./motion/SplitReveal";
import Reveal from "./Reveal";

export const SECTION_TITLE = "display text-balance text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.08]";

const SectionHeader = ({ meta, title, description, action, as = "h2", id, className = "mb-12 md:mb-16" }) => (
  <header className={`border-t border-white/10 pt-8 ${className}`}>
    {meta ? <p className="mb-6 text-sm text-neutral-500">{meta}</p> : null}
    {title && (
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitReveal as={as} id={id} className={`${SECTION_TITLE} lg:col-span-7`}>
          {title}
        </SplitReveal>
        {(description || action) && (
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            {description && <p className="max-w-[65ch] text-pretty leading-relaxed text-neutral-400">{description}</p>}
            {action && <div className={description ? "mt-6" : ""}>{action}</div>}
          </Reveal>
        )}
      </div>
    )}
  </header>
);

export default SectionHeader;
