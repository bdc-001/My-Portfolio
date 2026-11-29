import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { useReading } from "../lib/reading";

const Part = ({ post, index, current }) => {
  const read = useReading(post.slug)?.done;
  const hub = index === 0;
  const body = (
    <>
      <span className={`mt-0.5 w-6 shrink-0 font-mono text-xs ${current ? "text-accent" : "text-neutral-600"}`}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex-1">
        <span className={`block text-pretty leading-snug ${current ? "text-bone" : "text-neutral-300 group-hover:text-bone"}`}>
          {post.title}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-neutral-500">
          {hub && <span className="font-medium text-accent">Start here</span>}
          {post.readTime}
          {current && <span className="text-neutral-400">You are here</span>}
          {read && !current && (
            <span className="inline-flex items-center gap-1 text-accent">
              <FiCheck className="h-3 w-3" aria-hidden /> Read
            </span>
          )}
        </span>
      </span>
      {!current && (
        <FiArrowRight className="mt-1 h-4 w-4 shrink-0 text-neutral-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-bone" />
      )}
    </>
  );

  return (
    <li className="border-t border-white/[0.07] first:border-t-0">
      {current ? (
        <div className="flex gap-4 py-4" aria-current="page">
          {body}
        </div>
      ) : (
        <Link to={`/blog/${post.slug}`} className="group flex gap-4 py-4">
          {body}
        </Link>
      )}
    </li>
  );
};

/** Reading path for a post series; `currentSlug` marks the post the reader is on. */
const SeriesGuide = ({ series, currentSlug, className = "" }) => {
  if (!series || series.posts.length < 2) return null;
  return (
    <section className={`card relative isolate overflow-hidden p-6 md:p-8 ${className}`} aria-label={`Series: ${series.title}`}>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_100%_at_0%_0%,rgb(var(--accent)/0.12),transparent_65%)]" aria-hidden />
      <p className="label text-neutral-400">
        A series · {series.posts.length} essays
      </p>
      <h2 className="display mt-3 text-3xl md:text-4xl">{series.title}</h2>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-neutral-400">{series.blurb}</p>
      <ol className="mt-6">
        {series.posts.map((post, i) => (
          <Part key={post.slug} post={post} index={i} current={post.slug === currentSlug} />
        ))}
      </ol>
    </section>
  );
};

export default SeriesGuide;
