import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FEATURED_POST, POSTS } from "../lib/posts";
import SectionHeader from "./SectionHeader";
import BlogCard from "./BlogCard";
import Reveal from "./Reveal";

const PICKS = [FEATURED_POST, ...POSTS.filter((post) => post !== FEATURED_POST)].slice(0, 2);

const FeaturedWriting = () => (
  <section id="writing" className="container-site scroll-mt-24 py-20 md:py-28">
    <SectionHeader
      index="04"
      label="Writing"
      meta={`${POSTS.length} essays`}
      title={
        <>
          Stories &amp; <span className="text-neutral-500">shared lessons.</span>
        </>
      }
      description="Honest notes on AI, product and careers. Start with the one everyone asks me about: what the end of AI looks like for your paycheck."
      action={
        <Link to="/blog" className="btn-ghost group">
          All posts
          <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      }
    />

    <div className="grid gap-4 md:grid-cols-2">
      {PICKS.map((post, i) => (
        <Reveal key={post.slug} delay={i * 0.08} className="h-full">
          <BlogCard post={post} />
        </Reveal>
      ))}
    </div>
  </section>
);

export default FeaturedWriting;
