import { CanvasTexture, SRGBColorSpace } from "three";

/**
 * Faces printed behind the glass cards: the everyday artifacts of building a product.
 * Indexes 0-5 sit on the hero roadmap (two per column: discover, build, ship); the rest are the backlog.
 */
export const ARTIFACTS = [
  "interview",
  "stickies",
  "wireframe",
  "prd",
  "release",
  "metric",
  "roadmap",
  "ticket",
  "experiment",
  "burndown",
  "pullRequest",
  "funnel",
];

const W = 512;
const H = 318;
const C = {
  bg: "#1a1a29",
  panel: "#232336",
  line: "#3b3b55",
  faint: "#2c2c42",
  text: "#ececf6",
  sub: "#9d9db8",
  violet: "#a78bfa",
  indigo: "#818cf8",
  fuchsia: "#e879f9",
};
const SANS = "Geist, system-ui, sans-serif";
const MONO = '"Geist Mono", ui-monospace, monospace';

function painter(ctx) {
  const rr = (x, y, w, h, r, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    ctx.fill();
  };
  const text = (value, x, y, size, color, { weight = 500, font = SANS, align = "left" } = {}) => {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
    ctx.textAlign = "left";
  };
  const dot = (x, y, r, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  const header = (label, color, meta) => {
    dot(34, 38, 7, color);
    text(label, 52, 45, 19, C.text, { font: MONO });
    if (meta) text(meta, W - 28, 45, 16, C.sub, { font: MONO, align: "right" });
    ctx.fillStyle = C.faint;
    ctx.fillRect(24, 66, W - 48, 2);
  };
  const check = (x, y, size, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.16;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y);
    ctx.lineTo(x - size * 0.08, y + size * 0.22);
    ctx.lineTo(x + size * 0.32, y - size * 0.22);
    ctx.stroke();
  };
  const polyline = (points, color, width, dash) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash(dash ?? []);
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.setLineDash([]);
  };
  return { rr, text, dot, header, check, polyline };
}

const DRAW = {
  interview(ctx, p) {
    p.header("INTERVIEW #14", C.indigo, "12 MIN");
    p.rr(24, 88, W - 48, 128, 18, C.panel);
    p.text("\u201CWe skip anything", 46, 140, 32, C.text, { weight: 600 });
    p.text("under 30 seconds.\u201D", 46, 184, 32, C.text, { weight: 600 });
    p.dot(46, 262, 18, C.indigo);
    p.text("CX lead, BFSI", 76, 258, 19, C.text);
    p.text("customer call", 76, 282, 15, C.sub, { font: MONO });
    p.rr(W - 150, 246, 122, 34, 17, "rgba(129,140,248,0.22)");
    p.text("pain point", W - 89, 269, 16, C.indigo, { font: MONO, align: "center" });
  },
  stickies(ctx, p) {
    p.header("AFFINITY MAP", C.sub, "23 NOTES");
    const colors = ["rgba(167,139,250,0.85)", "rgba(129,140,248,0.85)", "rgba(232,121,249,0.8)"];
    const clusters = [
      [40, 92],
      [200, 104],
      [360, 90],
    ];
    clusters.forEach(([cx, cy], c) => {
      [0, 1, 2, 3].forEach((n) => {
        const x = cx + (n % 2) * 56 + (n > 1 ? 10 : 0);
        const y = cy + Math.floor(n / 2) * 96 + (n % 2) * 8;
        ctx.save();
        ctx.translate(x + 26, y + 26);
        ctx.rotate(((n * 37 + c * 11) % 9) * 0.012 - 0.05);
        p.rr(-26, -26, 92, 84, 6, colors[c]);
        p.rr(-14, -10, 60, 7, 3, "rgba(20,20,32,0.45)");
        p.rr(-14, 6, 40, 7, 3, "rgba(20,20,32,0.35)");
        ctx.restore();
      });
    });
  },
  wireframe(ctx, p) {
    p.header("WIREFRAME V2", C.violet, "FIGMA");
    p.rr(40, 84, 150, 220, 20, C.line);
    p.rr(48, 92, 134, 204, 14, C.bg);
    p.rr(60, 108, 70, 10, 5, C.line);
    p.rr(60, 132, 110, 54, 8, C.panel);
    p.rr(60, 196, 110, 10, 5, C.faint);
    p.rr(60, 214, 80, 10, 5, C.faint);
    p.rr(60, 252, 110, 30, 10, C.violet);
    [
      [132, "Empty state"],
      [204, "Rule preview"],
      [267, "Primary CTA"],
    ].forEach(([y, label]) => {
      p.polyline([
        [176, y],
        [236, y],
      ], C.violet, 2, [5, 6]);
      p.dot(236, y, 5, C.violet);
      p.text(label, 252, y + 7, 21, C.text);
    });
  },
  prd(ctx, p) {
    p.header("PRD: RULE ENGINE", C.violet, "DRAFT 3");
    p.text("Problem, users, success metric", 28, 110, 22, C.text, { weight: 600 });
    [
      [true, 320],
      [true, 260],
      [true, 290],
      [false, 210],
    ].forEach(([done, width], i) => {
      const y = 140 + i * 42;
      if (done) {
        p.rr(28, y, 26, 26, 7, C.violet);
        p.check(41, y + 13, 22, C.bg);
      } else {
        p.rr(28, y, 26, 26, 7, C.line);
        p.rr(31, y + 3, 20, 20, 5, C.bg);
      }
      p.rr(70, y + 8, width, 11, 5, done ? C.line : C.faint);
    });
  },
  release(ctx, p) {
    p.header("RELEASE v2.4", "#f5f5fa", "SHIPPED");
    p.dot(66, 128, 32, C.violet);
    p.check(66, 128, 34, C.bg);
    p.text("Shipped to 100%", 114, 140, 34, C.text, { weight: 600 });
    [
      ["+", "Self-hosted inference", C.violet],
      ["+", "Fine-tuned models", C.violet],
      ["\u2212", "65% infra cost", C.fuchsia],
    ].forEach(([mark, label, color], i) => {
      const y = 208 + i * 34;
      p.text(mark, 36, y, 22, color, { font: MONO, weight: 600 });
      p.text(label, 62, y, 20, C.text);
    });
  },
  metric(ctx, p) {
    p.header("LLM INFRA COST", C.fuchsia, "90 DAYS");
    p.text("\u221265%", 28, 140, 62, C.text, { weight: 600 });
    p.text("vs third-party APIs", 30, 170, 16, C.sub, { font: MONO });
    const points = [
      [28, 196],
      [100, 200],
      [170, 192],
      [230, 214],
      [300, 246],
      [370, 266],
      [430, 274],
      [486, 280],
    ];
    const gradient = ctx.createLinearGradient(0, 190, 0, 300);
    gradient.addColorStop(0, "rgba(167,139,250,0.4)");
    gradient.addColorStop(1, "rgba(167,139,250,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineTo(486, 304);
    ctx.lineTo(28, 304);
    ctx.fill();
    p.polyline(points, C.violet, 5);
    p.dot(486, 280, 8, C.text);
  },
  roadmap(ctx, p) {
    p.header("ROADMAP", C.indigo, "Q1");
    ["NOW", "NEXT", "LATER"].forEach((label, i) => {
      const x = 28 + i * 160;
      p.text(label, x, 100, 17, i ? C.sub : C.text, { font: MONO });
      ctx.fillStyle = C.faint;
      if (i) ctx.fillRect(x - 12, 84, 2, 220);
    });
    [
      [28, 130, 190, C.violet],
      [60, 172, 230, C.indigo],
      [190, 214, 200, "rgba(167,139,250,0.55)"],
      [300, 256, 180, C.line],
    ].forEach(([x, y, width, color]) => p.rr(x, y, width, 28, 9, color));
  },
  ticket(ctx, p) {
    p.header("PM-142", C.violet, "IN PROGRESS");
    p.text("Auto-score rejected calls", 28, 116, 28, C.text, { weight: 600 });
    p.rr(28, 140, 380, 12, 6, C.line);
    p.rr(28, 164, 260, 12, 6, C.faint);
    p.dot(46, 236, 16, C.indigo);
    p.dot(70, 236, 16, C.fuchsia);
    p.rr(104, 222, 76, 30, 15, C.panel);
    p.text("5 pts", 142, 243, 16, C.sub, { font: MONO, align: "center" });
    p.rr(28, 280, W - 56, 10, 5, C.faint);
    p.rr(28, 280, (W - 56) * 0.62, 10, 5, C.violet);
    p.text("62%", W - 28, 243, 18, C.violet, { font: MONO, align: "right" });
  },
  experiment(ctx, p) {
    p.header("A/B TEST", C.indigo, "95% CONF");
    [
      ["A", 0.41, C.line, "41%"],
      ["B", 0.53, C.violet, "53%"],
    ].forEach(([label, value, color, pct], i) => {
      const y = 104 + i * 70;
      p.text(label, 28, y + 34, 28, C.text, { font: MONO, weight: 600 });
      p.rr(70, y + 8, 330, 38, 10, C.faint);
      p.rr(70, y + 8, 330 * (value / 0.53), 38, 10, color);
      p.text(pct, W - 28, y + 36, 22, C.text, { font: MONO, align: "right" });
    });
    p.text("B wins: +12% activation", 28, 286, 24, C.violet, { weight: 600 });
  },
  burndown(ctx, p) {
    p.header("SPRINT 23", C.violet, "DAY 8/10");
    ctx.fillStyle = C.faint;
    ctx.fillRect(40, 90, 2, 200);
    ctx.fillRect(40, 288, 440, 2);
    p.polyline(
      [
        [44, 100],
        [476, 284],
      ],
      C.sub,
      3,
      [10, 10]
    );
    p.polyline(
      [
        [44, 100],
        [100, 104],
        [140, 140],
        [200, 146],
        [250, 190],
        [310, 200],
        [360, 236],
      ],
      C.violet,
      6
    );
    p.dot(360, 236, 9, C.text);
  },
  pullRequest(ctx, p) {
    p.header("PR #482", C.fuchsia, "MERGED");
    p.polyline(
      [
        [40, 150],
        [472, 150],
      ],
      C.line,
      6
    );
    ctx.strokeStyle = C.fuchsia;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(110, 150);
    ctx.bezierCurveTo(150, 96, 190, 96, 230, 96);
    ctx.lineTo(330, 96);
    ctx.bezierCurveTo(370, 96, 390, 150, 410, 150);
    ctx.stroke();
    [70, 110, 410, 460].forEach((x) => p.dot(x, 150, 11, x === 410 ? C.fuchsia : C.sub));
    [230, 280, 330].forEach((x) => p.dot(x, 96, 10, C.fuchsia));
    p.text("feat: no-code rule builder", 28, 222, 24, C.text, { weight: 600 });
    p.text("+1,284", 28, 270, 22, C.violet, { font: MONO });
    p.text("\u2212312", 124, 270, 22, C.fuchsia, { font: MONO });
  },
  funnel(ctx, p) {
    p.header("ACTIVATION", C.indigo, "WEEK 46");
    [
      ["Visit", 1],
      ["Sign up", 0.46],
      ["Setup", 0.31],
      ["Active", 0.24],
    ].forEach(([label, share], i) => {
      const y = 88 + i * 54;
      p.text(label, 28, y + 30, 19, C.sub);
      p.rr(130, y + 8, 300 * share, 32, 8, i === 3 ? C.violet : i ? C.indigo : C.line);
      p.text(`${Math.round(share * 100)}%`, W - 28, y + 31, 18, C.text, { font: MONO, align: "right" });
    });
  },
};

export function artifactTexture(kind, anisotropy = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;

  const paint = () => {
    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0, "#1f1f31");
    gradient.addColorStop(1, C.bg);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    DRAW[kind](ctx, painter(ctx));
    texture.needsUpdate = true;
  };
  paint();
  // Webfonts may still be loading on first paint; redraw once they land.
  document.fonts?.ready.then(paint);
  return texture;
}
