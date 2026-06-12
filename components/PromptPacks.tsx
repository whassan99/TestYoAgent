"use client";

import { useState } from "react";
import { promptPacks } from "@/lib/prompts";
import { useInView } from "@/lib/useInView";
import PromptCard from "./PromptCard";
import SectionHeading from "./SectionHeading";

const packAccents: Record<string, string> = {
  basics: "#FF5C00",
  vibes: "#a78bfa",
  roast: "#ff3b30",
  deep: "#38bdf8",
};

function PackSection({
  pack,
  index,
}: {
  pack: (typeof promptPacks)[number];
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const [allCopied, setAllCopied] = useState(false);
  const { ref, isInView } = useInView(0.1);

  const accent = packAccents[pack.id] || "#FF5C00";

  const handleCopyAll = async () => {
    const allText = pack.prompts
      .map((p, i) => `${i + 1}. ${p.text}`)
      .join("\n");
    await navigator.clipboard.writeText(allText);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 1500);
  };

  return (
    <div
      ref={ref}
      className={`relative rounded-none overflow-hidden transition-all duration-500 border-b border-border ${isInView ? "animate-in" : "opacity-0"}`}
      style={{
        animationDelay: `${index * 0.1}s`,
        background: isOpen
          ? `linear-gradient(135deg, ${accent}04 0%, transparent 50%)`
          : "transparent",
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 transition-all duration-300"
        style={{
          backgroundColor: accent,
          width: isOpen ? "4px" : "3px",
          opacity: isOpen ? 0.6 : 0.15,
        }}
      />

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 sm:py-6 pl-6 pr-4 text-left cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl">{pack.emoji}</span>
          <div>
            <h3 className="font-display font-[800] text-lg sm:text-xl text-white group-hover:text-[#FF5C00] transition-colors">
              {pack.name}
            </h3>
            <p className="text-sm text-muted mt-0.5">
              {pack.description}
              <span className="text-muted/60 ml-2">
                {pack.prompts.length} prompts
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`hidden sm:block text-xs font-mono transition-colors ${isOpen ? "text-muted" : "text-muted/40"}`}
          >
            {isOpen ? "[collapse]" : "[expand]"}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 16 16"
            fill="none"
            className={`text-muted transition-transform duration-300 shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="slide-down-enter pb-4 pl-3 pr-3">
          <div className="space-y-0">
            {pack.prompts.map((prompt, i) => (
              <PromptCard key={prompt.id} prompt={prompt} index={i} />
            ))}
          </div>

          <div className="mt-4 ml-6 mr-4">
            <button
              onClick={handleCopyAll}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-none uppercase tracking-wider text-[10px] font-medium transition-all duration-200 cursor-pointer ${
                allCopied
                  ? "bg-[#FF5C00]/15 text-[#FF5C00]"
                  : "bg-white/[0.04] text-muted-light border border-border hover:border-border-hover hover:bg-white/[0.06] hover:text-white active:scale-95"
              }`}
            >
              {allCopied ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8.5l3 3 6-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="check-draw"
                    />
                  </svg>
                  All {pack.prompts.length} copied!
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="5.5"
                      y="5.5"
                      width="7"
                      height="7"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M3.5 10.5v-7a1 1 0 011-1h7"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Copy all {pack.prompts.length}
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PromptPacks() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="prompts" ref={ref} className="px-6 pb-16 md:pb-24 max-w-3xl mx-auto">
      <SectionHeading index="02" title="The" accent="prompts" />
      <div className="space-y-0">
        {promptPacks.map((pack, i) => (
          <PackSection key={pack.id} pack={pack} index={i} />
        ))}
      </div>
    </section>
  );
}
