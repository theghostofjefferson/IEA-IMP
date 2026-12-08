/**
 * THE THEME SWITCH.
 *
 * One value. "light" is the original ivory design, exactly as it was; "dark"
 * is the experimental navy-and-ivory institutional theme. Change the value,
 * commit, deploy; nothing else needs touching.
 *
 *   export const THEME: Theme = "light";   // original appearance
 *   export const THEME: Theme = "dark";    // experimental dark theme
 *
 * How it works: `main.tsx` sets `data-theme` on <html> from this value. The
 * light palette is the untouched `:root` block in src/styles/index.css; the dark
 * theme is a single `html[data-theme="dark"]` block at the end of that file
 * that re-points the same colour tokens. With "light" that block never matches,
 * so the original appearance is restored, not approximated.
 *
 * There is deliberately no visitor-facing toggle.
 */
export type Theme = "light" | "dark";

export const THEME: Theme = "dark";

export const isDarkTheme = (): boolean => THEME === "dark";

/** Matches `--canvas` in each theme; used for the browser's address-bar colour. */
export const THEME_COLOR: Record<Theme, string> = { light: "#f4ecd8", dark: "#101725" };
