import { useEffect, useRef, useState, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { mulberry32 } from "@/components/sky/skyData";

const FIGURE_SRC = "/images/madison/engraving.webp";
const HEADER_PAD = 24;
/** Time the figure holds before it starts to come apart, then how long the change takes. */
const HOLD_MS = 1500;
const PLAY_MS = 4200;
const CREAM = "#f4ecd8";
const GOLD = "#c9a45c";
const SERIF = '"Latin Modern Roman", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';

type Field = {
  n: number;
  /** The quotation, rendered crisply; faded in once the particles have settled. */
  text: HTMLCanvasElement;
  fig: { x: number; y: number; w: number; h: number };
  fx: Float32Array;
  fy: Float32Array;
  tx: Float32Array;
  ty: Float32Array;
  start: Float32Array;
  curl: Float32Array;
  size: Float32Array;
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Greedy word wrap on an offscreen context. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function sample(ctx: CanvasRenderingContext2D, W: number, H: number, step: number): number[] {
  const { data } = ctx.getImageData(0, 0, W, H);
  const out: number[] = [];
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      if ((data[(y * W + x) * 4 + 3] ?? 0) > 140) out.push(x, y);
    }
  }
  return out;
}

/** Take `n` points at random, then order them top to bottom so heads become first lines. */
function pickSorted(points: number[], n: number, rnd: () => number): [number, number][] {
  const total = points.length / 2;
  const idx = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j]!, idx[i]!];
  }
  return idx
    .slice(0, n)
    .map((i): [number, number] => [points[i * 2]!, points[i * 2 + 1]!])
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}

type Quote = { text: string; emphasis: string; cite: string };

function buildField(img: HTMLImageElement, W: number, H: number, dpr: number, quote: Quote): Field | null {
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const mobile = W < 700;
  const rnd = mulberry32(1788);
  const top = HEADER_PAD;
  const usable = H - top;

  // 1. The figure, centred, about 72% of the usable height.
  // The engraving is landscape, so on a narrow screen its width, not its height, sets the size.
  const aspect = img.naturalWidth / img.naturalHeight;
  const figH = Math.min(usable * 0.72, (W * 0.94) / aspect);
  const figW = aspect * figH;
  ctx.clearRect(0, 0, W, H);
  const fig0 = { x: (W - figW) / 2, y: top + (usable - figH) / 2, w: figW, h: figH };
  ctx.drawImage(img, fig0.x, fig0.y, fig0.w, fig0.h);
  const fig = sample(ctx, W, H, 2);

  // 2. The quotation, laid out and centred. Drawn twice from the same layout:
  //    once at 1x to pick particle targets, once at device resolution to show
  //    as the finished, sharp text.
  const maxW = Math.min(W * 0.88, 960);
  const short = quote.text.length < 120;
  const fs = short
    ? mobile ? Math.max(20, W * 0.066) : Math.min(50, Math.max(26, W * 0.038))
    : mobile ? Math.max(15, W * 0.049) : Math.min(38, Math.max(20, W * 0.028));
  ctx.clearRect(0, 0, W, H);
  ctx.font = `${fs}px ${SERIF}`;
  const lines = wrap(ctx, quote.text, maxW);
  const lh = fs * 1.4;
  const citeFs = Math.max(11, fs * 0.5);
  const orn = fs * 1.7;
  const blockH = orn + lines.length * lh + citeFs * 3.2;
  const accentFrom = quote.text.indexOf(quote.emphasis);

  const paint = (c: CanvasRenderingContext2D, scale: number) => {
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, W, H);
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    const y0 = top + (usable - blockH) / 2;

    // Ornament: hairlines either side of a small diamond.
    const oy = y0 + fs * 0.5;
    const arm = Math.min(W * 0.1, 80);
    c.strokeStyle = "rgba(201,164,92,0.6)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(W / 2 - 14 - arm, oy);
    c.lineTo(W / 2 - 14, oy);
    c.moveTo(W / 2 + 14, oy);
    c.lineTo(W / 2 + 14 + arm, oy);
    c.stroke();
    c.save();
    c.translate(W / 2, oy);
    c.rotate(Math.PI / 4);
    c.strokeStyle = GOLD;
    c.strokeRect(-3, -3, 6, 6);
    c.restore();

    // Quotation, line by line, the closing phrase in gold.
    c.font = `${fs}px ${SERIF}`;
    let y = y0 + orn + fs;
    let consumed = 0;
    for (const line of lines) {
      const lineStart = quote.text.indexOf(line, consumed);
      consumed = lineStart + line.length;
      let x = W / 2 - c.measureText(line).width / 2;
      const words = line.split(" ");
      let at = lineStart;
      words.forEach((w, k) => {
        const piece = k < words.length - 1 ? `${w} ` : w;
        c.fillStyle = at >= accentFrom ? GOLD : CREAM;
        c.fillText(piece, x, y);
        x += c.measureText(piece).width;
        at += piece.length;
      });
      y += lh;
    }

    // Attribution.
    c.font = `${citeFs}px ${SERIF}`;
    c.fillStyle = "rgba(244,236,216,0.75)";
    c.textAlign = "center";
    y += citeFs * 1.2;
    c.fillText(quote.cite.toUpperCase().split("").join("\u200A"), W / 2, y);
  };

  paint(ctx, 1);
  const txt = sample(ctx, W, H, 2);
  const text = document.createElement("canvas");
  text.width = Math.round(W * dpr);
  text.height = Math.round(H * dpr);
  const tctx = text.getContext("2d");
  if (tctx) paint(tctx, dpr);

  const n = Math.min(mobile ? 4500 : 9000, fig.length / 2, txt.length / 2);
  if (n < 200) return null;
  const a = pickSorted(fig, n, rnd);
  const b = pickSorted(txt, n, rnd);

  const f: Field = {
    n,
    text,
    fig: fig0,
    fx: new Float32Array(n),
    fy: new Float32Array(n),
    tx: new Float32Array(n),
    ty: new Float32Array(n),
    start: new Float32Array(n),
    curl: new Float32Array(n),
    size: new Float32Array(n),
  };
  for (let i = 0; i < n; i++) {
    f.fx[i] = a[i]![0];
    f.fy[i] = a[i]![1];
    f.tx[i] = b[i]![0];
    f.ty[i] = b[i]![1];
    f.start[i] = 0.1 + rnd() * 0.34;
    f.curl[i] = (rnd() - 0.5) * (mobile ? 140 : 260);
    f.size[i] = (mobile ? 1.1 : 1.3) + rnd() * 0.9;
  }
  return f;
}

/**
 * A figure, in particles, that comes apart and regroups into the words of a
 * quotation. Used by the splash screen: the engraving breaks away from the
 * picture and becomes the line.
 *
 * It plays by itself, once, as soon as the image and the serif are ready. The
 * scene is decorative and aria-hidden; the caller supplies the text as real
 * content too (`fallback`), which is also shown if the image fails or the
 * canvas is unavailable.
 */
export function DissolveScene({ quote, fallback }: { quote: Quote; fallback: ReactNode }) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textKey = `${quote.text}|${quote.emphasis}|${quote.cite}`;

  useEffect(() => {
    if (reduced || failed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFailed(true);
      return;
    }

    let W = 0;
    let H = 0;
    let field: Field | null = null;
    let cur = 0;
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let alive = true;
    let img: HTMLImageElement | null = null;

    const rebuild = () => {
      if (!img) return;
      const rect = canvas.getBoundingClientRect();
      W = Math.round(rect.width);
      H = Math.round(rect.height);
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field = buildField(img, W, H, dpr, quote);
      if (!field) setFailed(true);
    };

    const draw = (now: number) => {
      if (!field) return;
      ctx.clearRect(0, 0, W, H);
      const { n, fx, fy, tx, ty, start, curl, size, text, fig } = field;
      const settled = cur > 0.86;
      const textFade = smooth(0.8, 0.97, cur);

      // The picture itself, faint, so the scene opens on a solid shape that the
      // particles then peel away from.
      const figA = 0.34 * (1 - smooth(0.05, 0.26, cur));
      if (figA > 0.005 && img) {
        ctx.globalAlpha = figA;
        ctx.drawImage(img, fig.x, fig.y, fig.w, fig.h);
      }
      // Particles start as dim as the engraving's own lines, so the picture reads
      // as one piece; each brightens only as it breaks away and heads for a letter.
      const base = 1 - textFade;
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass === 0 ? "rgb(244,236,216)" : "rgb(201,164,92)";
        for (let i = 0; i < n; i++) {
          const gold = i % 6 === 0; // every 6th particle is gold
          if ((pass === 1) !== gold) continue;
          const t = Math.min(1, Math.max(0, (cur - start[i]!) / 0.4));
          const e = ease(t);
          const arc = Math.sin(e * Math.PI);
          let x = fx[i]! + (tx[i]! - fx[i]!) * e + arc * curl[i]!;
          let y = fy[i]! + (ty[i]! - fy[i]!) * e - arc * Math.abs(curl[i]!) * 0.45;
          if (t === 0) {
            x += Math.sin(now * 0.0012 + i) * 0.3;
            y += Math.cos(now * 0.001 + i * 1.3) * 0.3;
          } else if (settled && t === 1) {
            x += Math.sin(now * 0.0016 + i) * 0.25;
          }
          ctx.globalAlpha = base * (0.14 + 0.8 * smooth(0, 0.3, t));
          const s = size[i]!;
          ctx.fillRect(x, y, s, s);
        }
      }
      ctx.globalAlpha = 1;
      if (textFade > 0.005) {
        ctx.globalAlpha = textFade;
        ctx.drawImage(text, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(64, now - (last || now));
      last = now;
      elapsed += dt;
      cur = Math.min(1, Math.max(0, (elapsed - HOLD_MS) / PLAY_MS));
      draw(now);
      // Once the words have settled there is nothing left to animate but a tiny drift.
      raf = requestAnimationFrame(loop);
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuild, 150);
    };
    window.addEventListener("resize", onResize);

    const image = new Image();
    image.onload = () => {
      img = image;
      const go = () => {
        if (!alive) return;
        rebuild();
        raf = requestAnimationFrame(loop);
      };
      // Text is sampled from pixels, so wait for the real serif to be ready.
      if (document.fonts?.ready) void document.fonts.ready.then(go);
      else go();
    };
    image.onerror = () => setFailed(true);
    image.src = FIGURE_SRC;

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, failed, textKey]);

  if (reduced || failed) return <>{fallback}</>;

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />;
}
