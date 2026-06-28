import { ReactNode } from "react";

export function Framework({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border border-border rounded-xl overflow-hidden my-8 not-prose">
      <div className="bg-foreground text-background px-5 py-3">
        <h4 className="font-bold text-sm uppercase tracking-wider">{title}</h4>
      </div>
      <div className="p-5 text-[0.95rem] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&>li]:mb-2">
        {children}
      </div>
    </div>
  );
}
