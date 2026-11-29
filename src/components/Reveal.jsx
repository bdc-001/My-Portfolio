import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

/** Block that rises into place as it enters the viewport. */
const Reveal = ({ as = "div", delay = 0, y = 24, className, children, ...rest }) => {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
