import { DissolveScene } from "@/components/intro/DissolveScene";

const QUOTE = {
  text: "If men were angels, no government would be necessary.",
  emphasis: "no government would be necessary.",
  cite: "James Madison \u00b7 Federalist No. 51",
};

/** The finished splash line as plain markup: for the shards, and if the animation cannot run. */
function StaticQuote() {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-8">
      <p className="measure-snug text-center font-serif text-2xl leading-snug text-ink-inverse sm:text-4xl">
        If men were angels, <span className="text-gold">no government would be necessary.</span>
        <span className="mt-5 block font-sans text-[0.7rem] uppercase tracking-[0.22em] text-ink-inverse/60">
          {QUOTE.cite}
        </span>
      </p>
    </div>
  );
}

/**
 * What the splash shows: the logo, the Madison line (formed from the engraving) and the prompt.
 *
 * It is its own component because it is drawn twice: once live, with its
 * entrance animations, and once per shard when the splash breaks apart (see
 * `ShatterExit`). Shards are `still`: they must look exactly like the finished
 * splash, so the entrance animations (which start from `opacity: 0`) are left
 * off rather than replayed.
 */
export function SplashBody({ still = false }: { still?: boolean }) {
  const anim = (cls: string) => (still ? "" : cls);
  const delay = (ms: number) => (still ? undefined : { animationDelay: `${ms}ms` });

  return (
    <>
      <div className="intro-frame" aria-hidden="true" />
      {/* Live: the engraving comes apart and becomes the line. Shards: the finished line. */}
      {still ? <StaticQuote /> : <DissolveScene quote={QUOTE} fallback={<StaticQuote />} />}

      <img
        src="/brand/stacked-dark.webp"
        alt=""
        width={900}
        height={381}
        className={`relative w-56 max-w-[70%] sm:w-72 ${anim("animate-[intro-label-in_600ms_cubic-bezier(0.16,1,0.3,1)_both]")}`}
        style={delay(100)}
      />

      {/* Keeps the logo at the top and the prompt at the bottom. */}
      <div aria-hidden="true" />

      {/* "Click anywhere to continue". */}
      <p
        className={`absolute inset-x-0 bottom-4 px-4 text-center type-caption text-ink-inverse/45 sm:bottom-6 ${anim("animate-[intro-label-in_500ms_cubic-bezier(0.16,1,0.3,1)_both]")}`}
        style={delay(1900)}
      >
        Click anywhere to continue
      </p>
    </>
  );
}
