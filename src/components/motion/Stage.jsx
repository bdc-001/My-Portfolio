import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { prefersReducedMotion } from "../../lib/motion";
import { modeForPath, stage } from "../../lib/stage";

/**
 * One WebGL canvas behind every page. Routes rearrange the same glass cards instead of
 * mounting new scenes; three.js loads after first paint so it never competes with LCP.
 */
const Stage = () => {
  const canvasRef = useRef(null);
  const { pathname } = useLocation();
  const firstPath = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    let disposed = false;
    let scene = null;

    const start = () =>
      import("../../lib/stageScene")
        .then(({ createStageScene }) => {
          if (disposed) return;
          scene = createStageScene(canvas, { still: prefersReducedMotion() });
          stage.attach(scene);
          canvas.dataset.ready = "true";
        })
        .catch(() => {});

    const idle = window.requestIdleCallback;
    const id = idle ? idle(start, { timeout: 1200 }) : setTimeout(start, 300);
    const onResize = () => scene?.resize();
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      if (idle) window.cancelIdleCallback(id);
      else clearTimeout(id);
      window.removeEventListener("resize", onResize);
      stage.detach();
      scene?.dispose();
    };
  }, []);

  useEffect(() => {
    stage.setMode(modeForPath(pathname));
    stage.setProgress(0);
    if (firstPath.current) firstPath.current = false;
    else stage.burst();
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 h-[100lvh] w-full opacity-0 transition-opacity duration-[1800ms] data-[ready=true]:opacity-100"
      aria-hidden
    />
  );
};

export default Stage;
