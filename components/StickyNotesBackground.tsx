"use client";

import { stickyNotes } from "@/lib/stickyNotes";

// Pre-computed positions and rotations to avoid hydration mismatch.
// Notes are concentrated in left (0-12%) and right (88-100%) gutters,
// with some scattered in the middle at vertical gaps between sections.
const notePositions: { top: string; left: string; rotate: number }[] = [
  // Left gutter
  { top: "3%", left: "2%", rotate: -3 },
  { top: "8%", left: "6%", rotate: 4 },
  { top: "14%", left: "1%", rotate: -5 },
  { top: "19%", left: "8%", rotate: 2 },
  { top: "25%", left: "3%", rotate: -4 },
  { top: "31%", left: "10%", rotate: 5 },
  { top: "37%", left: "1%", rotate: -2 },
  { top: "42%", left: "7%", rotate: 3 },
  { top: "48%", left: "4%", rotate: -6 },
  { top: "54%", left: "9%", rotate: 1 },
  { top: "60%", left: "2%", rotate: -3 },
  { top: "66%", left: "11%", rotate: 4 },
  { top: "72%", left: "5%", rotate: -5 },
  { top: "78%", left: "1%", rotate: 6 },
  { top: "84%", left: "8%", rotate: -1 },
  { top: "90%", left: "3%", rotate: 3 },
  { top: "95%", left: "10%", rotate: -4 },

  // Right gutter
  { top: "5%", left: "89%", rotate: 3 },
  { top: "11%", left: "93%", rotate: -5 },
  { top: "16%", left: "88%", rotate: 2 },
  { top: "22%", left: "95%", rotate: -3 },
  { top: "28%", left: "90%", rotate: 6 },
  { top: "34%", left: "94%", rotate: -2 },
  { top: "39%", left: "88%", rotate: 4 },
  { top: "45%", left: "92%", rotate: -6 },
  { top: "51%", left: "89%", rotate: 1 },
  { top: "57%", left: "96%", rotate: -4 },
  { top: "63%", left: "91%", rotate: 5 },
  { top: "69%", left: "88%", rotate: -1 },
  { top: "75%", left: "94%", rotate: 3 },
  { top: "81%", left: "90%", rotate: -5 },
  { top: "87%", left: "93%", rotate: 2 },
  { top: "93%", left: "89%", rotate: -3 },

  // Middle scattered (vertical gaps between sections)
  { top: "6%", left: "35%", rotate: -2 },
  { top: "12%", left: "65%", rotate: 4 },
  { top: "33%", left: "22%", rotate: -5 },
  { top: "36%", left: "72%", rotate: 3 },
  { top: "55%", left: "18%", rotate: -4 },
  { top: "58%", left: "78%", rotate: 2 },
  { top: "76%", left: "30%", rotate: 5 },
  { top: "80%", left: "60%", rotate: -3 },
  { top: "88%", left: "45%", rotate: 1 },
  { top: "92%", left: "55%", rotate: -6 },
  { top: "96%", left: "25%", rotate: 4 },
  { top: "98%", left: "70%", rotate: -2 },
  { top: "46%", left: "40%", rotate: 3 },
  { top: "68%", left: "50%", rotate: -1 },
];

export default function StickyNotesBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 hidden md:block">
      {stickyNotes.map((note, i) => {
        const pos = notePositions[i % notePositions.length];
        return (
          <div
            key={i}
            className="absolute font-mono text-[10px] sm:text-xs whitespace-nowrap px-2 py-1"
            style={{
              top: pos.top,
              left: pos.left,
              transform: `rotate(${pos.rotate}deg)`,
              color: "rgba(255, 255, 255, 0.09)",
              backgroundColor: "rgba(255, 92, 0, 0.04)",
            }}
          >
            {note}
          </div>
        );
      })}
    </div>
  );
}
