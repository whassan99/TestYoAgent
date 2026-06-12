export default function SectionHeading({
  index,
  title,
  accent,
}: {
  index: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="flex items-baseline gap-4 mb-6">
      <span className="font-mono text-xs text-[#FF5C00] tracking-widest shrink-0">
        № {index}
      </span>
      <h2 className="font-display font-[800] uppercase text-2xl sm:text-3xl tracking-tight leading-none">
        {title}{" "}
        {accent && (
          <span className="font-accent italic lowercase text-[#FF5C00]">
            {accent}
          </span>
        )}
      </h2>
      <div className="hidden sm:block flex-1 h-px bg-border self-center" />
    </div>
  );
}
