"use client";

import { useState } from "react";
import { megaPrompt, testQuestions } from "@/lib/prompts";
import { useInView } from "@/lib/useInView";
import SectionHeading from "./SectionHeading";

const SITE_URL = "https://testyoagent.com";

function verdictFor(correct: number): { grade: string; line: string } {
  if (correct >= 10) return { grade: "S", line: "it IS you. seek help." };
  if (correct >= 8)
    return { grade: "A", line: "your AI is basically your therapist" };
  if (correct >= 6)
    return { grade: "B", line: "it's been paying attention. mostly." };
  if (correct >= 4)
    return { grade: "C", line: "knows your name. guesses the rest." };
  if (correct >= 2) return { grade: "D", line: "y'all just met?" };
  return { grade: "F", line: "it thinks you're a different person" };
}

function CopyIcon() {
  return (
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
  );
}

function CheckIcon() {
  return (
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
  );
}

export default function Scorecard() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    Array(testQuestions.length).fill(null)
  );
  const [promptCopied, setPromptCopied] = useState(false);
  const [resultCopied, setResultCopied] = useState(false);
  const { ref, isInView } = useInView(0.05);

  const correct = answers.filter((a) => a === true).length;
  const answered = answers.filter((a) => a !== null).length;
  const done = answered === testQuestions.length;
  const pct = Math.round((correct / testQuestions.length) * 100);
  const verdict = verdictFor(correct);

  const setAnswer = (i: number, val: boolean) =>
    setAnswers((prev) =>
      prev.map((a, j) => (j === i ? (a === val ? null : val) : a))
    );

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(megaPrompt);
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 1500);
  };

  const shareText = `my AI scored ${correct}/10 on knowing me. grade: ${verdict.grade} — "${verdict.line}"\n\nhow well does yours know you? ${SITE_URL}`;

  const handleCopyResult = async () => {
    await navigator.clipboard.writeText(shareText);
    setResultCopied(true);
    setTimeout(() => setResultCopied(false), 1500);
  };

  return (
    <section
      id="scorecard"
      ref={ref}
      className={`px-6 pb-20 md:pb-28 max-w-3xl mx-auto scroll-mt-8 ${isInView ? "animate-in" : "opacity-0"}`}
    >
      <SectionHeading index="03" title="The scorecard" accent="grade it" />

      {/* Step 1: copy the test */}
      <div className="border-2 border-border bg-surface">
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-border">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            step 1 — copy the test, paste it into your AI
          </p>
          <button
            onClick={handleCopyPrompt}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-none uppercase tracking-wider text-[11px] font-bold transition-all duration-200 cursor-pointer ${
              promptCopied
                ? "bg-[#FF5C00]/15 text-[#FF5C00]"
                : "bg-[#FF5C00] text-black hover:bg-white active:scale-95"
            }`}
          >
            {promptCopied ? (
              <>
                <CheckIcon /> Copied!
              </>
            ) : (
              <>
                <CopyIcon /> Copy the test
              </>
            )}
          </button>
        </div>
        <pre className="px-5 py-4 font-mono text-xs leading-relaxed text-muted-light whitespace-pre-wrap max-h-44 overflow-y-auto">
          {megaPrompt}
        </pre>
      </div>

      {/* Step 2: score the answers */}
      <div className="mt-4 border-2 border-border bg-surface">
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-border">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            step 2 — score what came back
          </p>
          <span className="font-mono text-[11px] tracking-widest text-muted">
            {answered}/{testQuestions.length} scored
          </span>
        </div>

        <div>
          {testQuestions.map((q, i) => (
            <div
              key={q.label}
              className="flex items-center gap-3 px-5 py-3 border-b border-border last:border-b-0"
            >
              <span className="font-mono text-xs text-[#FF5C00]/40 w-6 text-right select-none shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-sm font-light text-neutral-300 min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted block sm:inline sm:mr-3">
                  {q.label}
                </span>
                <span className="hidden sm:inline text-neutral-400">
                  {q.text}
                </span>
              </span>
              <div className="flex shrink-0">
                <button
                  onClick={() => setAnswer(i, true)}
                  aria-pressed={answers[i] === true}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-all duration-150 cursor-pointer ${
                    answers[i] === true
                      ? "bg-[#FF5C00] border-[#FF5C00] text-black font-bold"
                      : "border-border text-muted hover:border-[#FF5C00] hover:text-[#FF5C00]"
                  }`}
                >
                  ✓<span className="hidden md:inline"> nailed it</span>
                </button>
                <button
                  onClick={() => setAnswer(i, false)}
                  aria-pressed={answers[i] === false}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border border-l-0 transition-all duration-150 cursor-pointer ${
                    answers[i] === false
                      ? "bg-white border-white text-black font-bold"
                      : "border-border text-muted hover:border-white hover:text-white"
                  }`}
                >
                  ✗<span className="hidden md:inline"> way off</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verdict */}
      {done ? (
        <div className="animate-in-scale relative mt-8 border-2 border-white bg-[#0d0d0d] overflow-hidden">
          {/* Grade stamp */}
          <div
            className="absolute top-5 right-5 sm:top-7 sm:right-8 border-4 border-[#FF5C00] text-[#FF5C00] font-display font-[800] text-4xl sm:text-5xl px-4 py-1 select-none"
            style={{ transform: "rotate(-8deg)" }}
          >
            {verdict.grade}
          </div>

          <div className="px-6 sm:px-8 pt-7 pb-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              official result — do not dispute
            </p>
            <p className="font-display font-[800] uppercase leading-none text-[clamp(3.5rem,12vw,7rem)] mt-3">
              {pct}
              <span className="text-[#FF5C00]">%</span>
            </p>
            <p className="font-accent italic text-xl sm:text-2xl text-neutral-200 mt-2">
              {verdict.line}
            </p>
          </div>

          <div className="mx-6 sm:mx-8 border-t border-dashed border-border-hover" />

          <div className="px-6 sm:px-8 py-4 font-mono text-[11px] uppercase tracking-wider text-muted space-y-1">
            <p>
              nailed it ........ {correct}/{testQuestions.length}
            </p>
            <p>
              way off ......... {testQuestions.length - correct}/
              {testQuestions.length}
            </p>
            <p>certified by ..... your AI</p>
          </div>

          <div className="mx-6 sm:mx-8 border-t border-dashed border-border-hover" />

          <div className="px-6 sm:px-8 py-5 flex flex-wrap items-center gap-3">
            <a
              href={`https://x.com/intent/post?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5C00] text-black font-display font-[800] uppercase tracking-wider text-xs hover:bg-white transition-colors duration-200 active:scale-95"
            >
              Post the receipt
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <button
              onClick={handleCopyResult}
              className={`inline-flex items-center gap-2 px-5 py-2.5 border font-mono uppercase tracking-wider text-[11px] transition-all duration-200 cursor-pointer ${
                resultCopied
                  ? "border-[#FF5C00] text-[#FF5C00]"
                  : "border-border-hover text-muted-light hover:border-white hover:text-white active:scale-95"
              }`}
            >
              {resultCopied ? (
                <>
                  <CheckIcon /> Copied!
                </>
              ) : (
                <>
                  <CopyIcon /> Copy result
                </>
              )}
            </button>
            <button
              onClick={() =>
                setAnswers(Array(testQuestions.length).fill(null))
              }
              className="ml-auto font-mono text-[11px] uppercase tracking-wider text-muted hover:text-white transition-colors cursor-pointer"
            >
              [retest]
            </button>
            <p className="w-full font-mono text-[10px] uppercase tracking-widest text-muted/50">
              testyoagent.com ✶ no data collected ✶ just vibes
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted text-center">
          {answered === 0
            ? "your verdict prints here once all 10 are scored"
            : `${testQuestions.length - answered} more to score...`}
        </p>
      )}
    </section>
  );
}
