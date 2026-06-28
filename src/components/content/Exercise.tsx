import { ReactNode } from "react";

export function Exercise({
  title = "Exercise",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="border-2 border-accent/20 rounded-xl p-6 my-8 not-prose bg-accent-light/30">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-accent text-accent-foreground text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
          {title}
        </span>
      </div>
      <div className="text-foreground text-[0.95rem] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&>li]:mb-1">
        {children}
      </div>
    </div>
  );
}
