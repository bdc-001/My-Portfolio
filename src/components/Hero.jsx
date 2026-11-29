import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { CONTACT } from "../constants";
import { prefersReducedMotion } from "../lib/motion";
import { POSTS } from "../lib/posts";
import horizon from "../assets/horizon-portrait.webp";

const PROOF = ["LinkedIn Top PM Voice", `${POSTS.length} essays and counting`, "IIT (ISM) Dhanbad"];

const EASE = [0.16, 1, 0.3, 1];

const rise = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Full-bleed first screen: type on the left, a violet horizon, and a portrait held in shadow. */
const Hero = () => {
  const quiet = prefersReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const arcY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden" aria-label="Introduction">
      <motion.div
        className="pointer-events-none absolute bottom-0 right-[-18%] z-[1] aspect-[3/4] h-[70%] origin-bottom sm:right-[2%] sm:h-[88%] lg:right-[7%] xl:right-[9%]"
        style={quiet ? undefined : { y: portraitY, scale: portraitScale }}
      >
        <motion.div className="absolute inset-0" style={quiet ? undefined : { y: arcY }} aria-hidden>
          <motion.div
            className="absolute left-[54%] top-[-90%] aspect-square w-[140%] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle closest-side, rgb(var(--accent) / 0.16) 0%, rgb(var(--accent) / 0.08) 78%, rgb(var(--accent) / 0.35) 87%, rgb(237 233 254 / 0.95) 90%, rgb(var(--accent) / 0.45) 92%, rgb(var(--accent) / 0.12) 96%, transparent 100%)",
              filter: "blur(1px)",
            }}
            animate={quiet ? undefined : { opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.img
          src={horizon}
          alt="Arsalaan Mohammed"
          className="relative h-full w-full object-cover mix-blend-lighten [mask-image:radial-gradient(ellipse_closest-side_at_56%_48%,black_62%,transparent_100%)]"
          initial={quiet ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[min(40rem,50%)] bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" aria-hidden />

      <motion.div
        className="container-site relative z-10 flex min-h-[100svh] items-end pb-16 pt-28 sm:items-center sm:pb-0 sm:pt-20"
        style={quiet ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <motion.div
          className="max-w-xl"
          initial={quiet ? "visible" : "hidden"}
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } } }}
        >
          <motion.h1 variants={rise} className="display text-balance text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[0.98] text-white">
            Building with AI,
            <span className="mt-1 block text-neutral-500">in public.</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-md text-pretty text-base leading-relaxed text-neutral-300 sm:text-lg">
            I'm a product manager at Convin.ai. I write honest notes on AI, product and careers: what worked, what broke, and what I'd do differently.
          </motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/blog" className="btn-primary !rounded-full !px-5 !py-3">
              Read the notes
              <FiArrowUpRight className="h-4 w-4" />
            </Link>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !rounded-full !px-5 !py-3">
              <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden />
              Follow on LinkedIn
            </a>
          </motion.div>
          <motion.ul variants={rise} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500">
            {PROOF.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden />
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
