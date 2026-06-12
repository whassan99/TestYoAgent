export default function Hero() {
  return (
    <section className="relative px-6 pt-12 pb-10 md:pt-20 md:pb-14 max-w-5xl mx-auto">
      {/* Mono kicker */}
      <div
        className="animate-in flex items-center gap-3 mb-8 font-mono text-[11px] uppercase tracking-widest text-muted"
        style={{ animationDelay: "0s" }}
      >
        <span className="inline-block w-2 h-2 bg-[#FF5C00]" />
        testyoagent
        <span className="text-muted/50">/ no signup. no data. just vibes.</span>
      </div>

      {/* Headline - brutalist, massive */}
      <h1
        className="animate-in font-display font-[800] uppercase text-[clamp(3rem,10vw,8rem)] leading-[0.88] tracking-tight"
        style={{ animationDelay: "0.05s" }}
      >
        how well does
        <br />
        your AI{" "}
        <span className="font-accent italic lowercase text-[#FF5C00]">really</span>
        <br />
        know you?
      </h1>

      {/* Subhead */}
      <p
        className="animate-in mt-6 max-w-xl text-lg font-light text-neutral-400 leading-relaxed"
        style={{ animationDelay: "0.15s" }}
      >
        copy a prompt. paste it into your AI.{" "}
        <span className="font-accent italic text-white">
          laugh, cry, or screenshot it.
        </span>
      </p>

      {/* Steps strip + CTA — asymmetric, sharp */}
      <div
        className="animate-in mt-10 grid grid-cols-1 sm:grid-cols-[1.2fr_1fr_1fr_auto] border-2 border-border"
        style={{ animationDelay: "0.25s" }}
      >
        {[
          { n: "01", label: "copy" },
          { n: "02", label: "paste" },
          { n: "03", label: "find out" },
        ].map((step) => (
          <div
            key={step.n}
            className="flex items-baseline gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-border"
          >
            <span className="font-mono text-xs text-[#FF5C00]">{step.n}</span>
            <span className="font-display font-[800] uppercase tracking-tight text-lg">
              {step.label}
            </span>
          </div>
        ))}
        <a
          href="#scorecard"
          className="flex items-center justify-center gap-2 px-6 py-4 bg-[#FF5C00] text-black font-display font-[800] uppercase tracking-tight text-lg hover:bg-white transition-colors duration-200 active:scale-[0.98]"
        >
          run the full test
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
