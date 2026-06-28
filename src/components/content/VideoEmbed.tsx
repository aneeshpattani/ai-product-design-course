export function VideoEmbed({
  src,
  title = "Video",
}: {
  src: string;
  title?: string;
}) {
  return (
    <div className="my-8 not-prose">
      <div className="relative w-full rounded-xl overflow-hidden shadow-sm" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      {title !== "Video" && (
        <p className="text-sm text-muted-foreground mt-2 text-center">{title}</p>
      )}
    </div>
  );
}
