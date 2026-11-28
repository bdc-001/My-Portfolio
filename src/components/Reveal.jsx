import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

/** Block that tips up out of depth as it enters the viewport. */
const Reveal = ({ as = "div", delay = 0, y = 24, className, children, ...rest }) => {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      initial={{ opacity: 0, y: y * 1.6, rotateX: 18, scale: 0.96, transformPerspective: 1000 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      style={{ transformOrigin: "50% 100%" }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
