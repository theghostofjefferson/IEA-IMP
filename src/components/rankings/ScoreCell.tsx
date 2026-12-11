import { ScoreBar } from "@/components/data-display/ScoreBar";
import { band, costBand } from "@/lib/scoring";
import { cn } from "@/lib/utils";

/**
 * A metric score in a table cell.
 *
 * Always tabular so the column aligns on the decimal, always band-coloured so
 * the column can be read at a glance without reading the numbers, and — on
 * desktop — always paired with a bar. The number alone is not a comparison; the
 * bar is what makes a column scannable.
 *
 * `costRating` marks the Net Cost column. Its stored 0-100 rating is direct:
 * lower is less favourable (red), higher is more favourable (green).
 */
export function ScoreCell({
  value,
  costRating = false,
  bar = false,
  className,
}: {
  value: number;
  costRating?: boolean;
  bar?: boolean;
  className?: string;
}) {
  const colorBand = costRating ? costBand(value) : band(value);
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "type-numeric-sm",
            colorBand === "strong" && "text-band-strong",
            colorBand === "fair" && "text-band-fair",
            colorBand === "weak" && "text-band-weak",
          )}
        >
          {value.toFixed(1)}
        </span>
        {costRating ? (
          <span className="type-caption text-ink-faint" title="Higher rating is more favourable">
            ↑
          </span>
        ) : null}
      </div>
      {bar ? <ScoreBar value={value} size="sm" tone={colorBand} label={`${value.toFixed(1)} out of 100`} /> : null}
    </div>
  );
}

/** The overall score, set larger than the metric cells — it is the headline. */
export function OverallCell({ value }: { value: number }) {
  const b = band(value);
  return (
    <div className="flex flex-col items-end gap-1.5">
      <span
        className={cn(
          "type-numeric",
          b === "strong" && "text-band-strong",
          b === "fair" && "text-band-fair",
          b === "weak" && "text-band-weak",
        )}
      >
        {value.toFixed(1)}
      </span>
      <ScoreBar value={value} size="sm" label={`Overall ${value.toFixed(1)} out of 100`} />
    </div>
  );
}
