const HREF = "https://tally.so/r/WJNKbj";

/**
 * Link to the student concern report form. The form itself opens on Tally, so
 * pages carry a single button rather than the embedded form.
 */
export function ConcernForm({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="mt-6">
      <a
        href={HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={
          onDark
            ? "inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#f4ecd8] px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-[#131a2c] transition-opacity hover:opacity-90"
            : "inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-ink-inverse transition-opacity hover:opacity-90"
        }
      >
        Report a concern <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
