import { ReactNode } from "react";

export function DiscussionPrompt({ children }: { children: ReactNode }) {
  return (
    <div className="bg-muted border border-border rounded-xl p-6 my-8 not-prose">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          💬 Discussion Prompt
        </span>
      </div>
      <div className="text-foreground text-lg font-medium italic leading-relaxed">
        {children}
      </div>
    </div>
  );
}
