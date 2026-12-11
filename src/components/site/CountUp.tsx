import { useEffect, useState } from "react";

import { useReveal } from "@/hooks/useReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A figure that counts up to `to` the first time it scrolls into view.
 *
 * The final value is always what assistive tech reads (`aria-label`) and what
 * is rendered with reduced motion, without IntersectionObserver, or before
 * hydration, so the number is never wrong or missing — only the in-between
 * frames are decoration. Tabular figures keep the width steady while counting.
 */
export function CountUp({
  to,
  suffix = "",
  durationMs = 1400,
  delayMs = 0,
  decimals = 0,
  className,
}: {
  to: number;
  suffix?: string;
  durationMs?: number;
  delayMs?: number;
  /** Digits after the point; the final value is exact, only the in-between frames are rounded. */
  decimals?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delayMs;
      const t = Math.min(Math.max((now - start) / durationMs, 0), 1);
      // easeOutExpo: fast start, long settle.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const k = 10 ** decimals;
      setValue(Math.round(to * eased * k) / k);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, reducedMotion, to, durationMs, delayMs, decimals]);

  return (
    <span ref={ref} aria-label={`${to}${suffix}`} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden="true">
        {(reducedMotion ? to : value).toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}
