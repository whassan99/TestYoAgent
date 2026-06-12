import { stickyNotes } from "@/lib/stickyNotes";

export default function Ticker() {
  const items = stickyNotes.slice(0, 24);

  return (
    <div
      aria-hidden="true"
      className="relative border-y-2 border-border py-2.5 overflow-hidden select-none my-4 md:my-8"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((note, i) => (
              <span
                key={i}
                className="flex items-center font-mono text-[11px] uppercase tracking-wider text-muted whitespace-nowrap"
              >
                <span className="px-4">{note}</span>
                <span className="text-[#FF5C00]/60">✶</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* Edge fades */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent" />
    </div>
  );
}
