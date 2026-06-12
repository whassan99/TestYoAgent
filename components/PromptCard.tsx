"use client";

import { useState } from "react";
import type { Prompt } from "@/lib/prompts";

export default function PromptCard({
  prompt,
  index,
}: {
  prompt: Prompt;
  index: number;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="group relative flex items-start gap-4 p-4 sm:p-5 rounded-none transition-all duration-200 hover:bg-white/[0.04]">
      {/* Number */}
      <span className="text-sm font-bold text-[#FF5C00]/40 pt-0.5 select-none shrink-0 w-5 text-right">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Prompt text */}
      <p className="flex-1 text-[15px] text-neutral-300 leading-relaxed font-light group-hover:text-white transition-colors">
        {prompt.text}
      </p>

      {/* Copy button */}
      <button
        onClick={handleCopy}
        className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-medium transition-all duration-200 cursor-pointer ${
          copied
            ? "bg-[#FF5C00]/15 text-[#FF5C00] copy-flash"
            : "sm:opacity-40 opacity-0 group-hover:opacity-100 sm:group-hover:opacity-100 bg-white/5 text-muted-light hover:bg-white/10 hover:text-white active:scale-90"
        }`}
      >
        {copied ? (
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
            Copied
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
            Copy
          </>
        )}
      </button>

      {/* Bottom border that's not full-width */}
      <div className="absolute bottom-0 left-9 right-4 h-px bg-border" />
    </div>
  );
}
