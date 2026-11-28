const TILT = 7;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const trackPointer = (event) => {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  if (event.pointerType !== "mouse" || reducedMotion()) return;
  el.style.setProperty("--ry", `${(x / rect.width - 0.5) * TILT}deg`);
  el.style.setProperty("--rx", `${(0.5 - y / rect.height) * TILT}deg`);
};

const settle = (event) => {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
};

/** Glass card that tilts toward the pointer and catches a moving glare. */
const GlowCard = ({ as: Tag = "div", className = "", children, ...rest }) => (
  <Tag onPointerMove={trackPointer} onPointerLeave={settle} className={`glow-card ${className}`} {...rest}>
    {children}
  </Tag>
);

export default GlowCard;
