import { TallyEmbed } from "@/components/site/TallyEmbed";

const SRC = "https://tally.so/embed/WJNKbj?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

/**
 * The student concern report form, for places that used to point students at an
 * email address. On a dark panel it sits in an ivory inset, because the form
 * draws its own dark text on a transparent background and would otherwise be
 * unreadable (and would stay so if the dark theme is on).
 */
export function ConcernForm({ onDark = false }: { onDark?: boolean }) {
  return (
    <div
      className={onDark ? "mt-6 rounded-sm p-4 sm:p-6" : "mt-6"}
      style={onDark ? { backgroundColor: "#f4ecd8", colorScheme: "light" } : undefined}
    >
      <TallyEmbed src={SRC} title="IEA Student Concern Report" reservedHeight={420} />
    </div>
  );
}
