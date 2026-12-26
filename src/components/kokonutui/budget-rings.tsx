"use client";

/**
 * Adapted from kokonut UI's Apple Activity Card
 * (https://kokonutui.com/docs/components/apple-activity-card — MIT).
 * Keeps the original mechanism (three concentric animated SVG progress
 * rings, stroke-dashoffset reveal, now plain CSS so the page ships without
 * an animation library) but makes the ring data
 * a prop instead of a hardcoded Move/Exercise/Stand demo dataset, and
 * drops the neon gradient fills + glow filter for solid ledger colors —
 * these rings show real computed numbers, not decoration. `fraction`
 * drives the ring fill directly so the same component works for both
 * kcal-ratio rings (Composition) and gram-based rings (Macros), which
 * don't share a natural current/target shape.
 */

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface RingDatum {
  label: string;
  fraction: number;
  display: string;
  color: string;
  size: number;
}

interface CircleProgressProps {
  data: RingDatum;
  index: number;
}

function CircleProgress({ data, index }: CircleProgressProps) {
  const strokeWidth = 14;
  const radius = (data.size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const value = Math.min(100, Math.max(0, data.fraction));
  const progress = ((100 - value) / 100) * circumference;

  return (
    <div
      className="ring-pop absolute inset-0 flex items-center justify-center"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <svg
        aria-label={`${data.label}: ${Math.round(value)}%`}
        className="-rotate-90"
        height={data.size}
        viewBox={`0 0 ${data.size} ${data.size}`}
        width={data.size}
      >
        <title>{`${data.label}: ${Math.round(value)}%`}</title>
        <circle cx={data.size / 2} cy={data.size / 2} fill="none" r={radius} stroke="var(--color-line)" strokeWidth={strokeWidth} />
        <circle
          className="ring-draw"
          cx={data.size / 2}
          cy={data.size / 2}
          fill="none"
          r={radius}
          stroke={data.color}
          strokeDasharray={circumference}
          strokeLinecap="butt"
          strokeWidth={strokeWidth}
          style={{ strokeDashoffset: progress, '--ring-full': circumference, animationDelay: `${index * 0.15}s` } as CSSProperties}
        />
      </svg>
    </div>
  );
}

export default function BudgetRings({ rings, className }: { rings: RingDatum[]; className?: string }) {
  const outerSize = rings[0]?.size ?? 180;
  return (
    <div className={cn('flex items-center', className)}>
      <div className="relative shrink-0" style={{ height: outerSize, width: outerSize }}>
        {rings.map((r, i) => (
          <CircleProgress data={r} index={i} key={r.label} />
        ))}
      </div>
      <div className="ml-4 flex min-w-0 flex-col gap-3 sm:ml-6">
        {rings.map(r => (
          <div className="flex flex-col" key={r.label}>
            <span className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-text uppercase">
              <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: r.color }} />
              {r.label}
            </span>
            <span className="text-base font-bold text-ink tabular-nums">{r.display}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
