/**
 * Bridge between React and the site-wide WebGL stage. Calls made before the scene has
 * loaded are remembered and replayed on attach, so components never wait for the shader.
 */
const pending = { mode: "drift", progress: 0 };
let scene = null;

export const stage = {
  attach(instance) {
    scene = instance;
    scene.setMode(pending.mode);
    scene.setProgress(pending.progress);
  },
  detach() {
    scene = null;
  },
  setMode(mode) {
    pending.mode = mode;
    scene?.setMode(mode);
  },
  setProgress(value) {
    pending.progress = value;
    scene?.setProgress(value);
  },
  burst() {
    scene?.burst();
  },
};

export const modeForPath = (pathname) => {
  if (pathname === "/") return "drift";
  if (/^\/(work|blog)\/[^/]+|^\/case-studies\/[^/]+\/[^/]+/.test(pathname)) return "read";
  if (/^\/(work|case-studies)/.test(pathname)) return "stack";
  if (/^\/blog/.test(pathname)) return "drift";
  return "chaos";
};
