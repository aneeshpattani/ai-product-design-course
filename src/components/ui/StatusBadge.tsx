export function StatusBadge({ status }: { status: "published" | "coming-soon" }) {
  if (status === "published") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-success bg-success-light px-2 py-0.5 rounded-full">
        <span className="w-1.5 h-1.5 bg-success rounded-full" />
        Available
      </span>
    );
  }

  return (
    <span className="inline-flex items-center text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
      Coming Soon
    </span>
  );
}
