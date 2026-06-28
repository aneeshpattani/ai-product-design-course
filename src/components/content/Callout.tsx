import { ReactNode } from "react";

type CalloutType = "tip" | "warning" | "key" | "info";

const styles: Record<CalloutType, { bg: string; border: string; icon: string }> = {
  tip: { bg: "bg-success-light", border: "border-success", icon: "💡" },
  warning: { bg: "bg-warning-light", border: "border-warning", icon: "⚠️" },
  key: { bg: "bg-accent-light", border: "border-accent", icon: "🔑" },
  info: { bg: "bg-info-light", border: "border-info", icon: "ℹ️" },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const s = styles[type];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} rounded-r-lg p-4 my-6 not-prose`}>
      {title && (
        <p className="font-semibold text-foreground mb-1">
          <span className="mr-2">{s.icon}</span>
          {title}
        </p>
      )}
      <div className="text-foreground/80 text-[0.95rem] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
