import { Link } from "react-router";

const HREF = "/report-a-concern";

/**
 * Link to the on-site concern report page (`/report-a-concern`), which carries
 * the form. Pages show a single button rather than the embedded form.
 */
export function ConcernForm({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="mt-6">
      <Link
        to={HREF}
        className={
          onDark
            ? "inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#f4ecd8] px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-[#131a2c] transition-opacity hover:opacity-90"
            : "inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-ink-inverse transition-opacity hover:opacity-90"
        }
      >
        Report a concern <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
