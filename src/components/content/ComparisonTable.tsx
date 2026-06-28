import { ReactNode } from "react";

export function ComparisonTable({
  left,
  right,
  leftLabel = "Before",
  rightLabel = "After",
}: {
  left: ReactNode;
  right: ReactNode;
  leftLabel?: string;
  rightLabel?: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 not-prose">
      <div className="border border-border rounded-xl p-5">
        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
          {leftLabel}
        </h4>
        <div className="text-[0.95rem] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0">
          {left}
        </div>
      </div>
      <div className="border-2 border-accent rounded-xl p-5 bg-accent-light/20">
        <h4 className="text-sm font-bold uppercase tracking-wider text-accent mb-3">
          {rightLabel}
        </h4>
        <div className="text-[0.95rem] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0">
          {right}
        </div>
      </div>
    </div>
  );
}
