import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { ProjectBeforeAfter } from '../data/projectTemplates';

function ComparisonVisualPlate({
  variant,
  side,
  summary,
}: {
  variant: ProjectBeforeAfter['beforeVariant'] | ProjectBeforeAfter['afterVariant'];
  side: 'before' | 'after';
  summary: string;
}) {
  const isBefore = side === 'before';
  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-6 sm:p-8 ${
        isBefore ? 'bg-[#EFE0C9] text-[#422515]' : 'bg-[#3A1014] text-[#E7CBA4]'
      }`}
    >
      <div className="flex items-center justify-between border-b border-current/20 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider">
          {isBefore ? 'Initial Structure' : 'Refined Outcome'}
        </span>
        <span className="text-xs opacity-75">{variant.replace('-', ' ')}</span>
      </div>

      {/* Structural architectural preview */}
      <div className="my-auto py-4">
        {isBefore ? (
          <div className="space-y-3">
            <div className="h-5 w-3/4 border border-dashed border-[#422515]/45 bg-[#F7EFE2]/60" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-16 border border-dashed border-[#422515]/40 bg-[#F7EFE2]/50" />
              <div className="h-16 border border-dashed border-[#422515]/40 bg-[#F7EFE2]/50" />
              <div className="h-16 border border-dashed border-[#422515]/40 bg-[#F7EFE2]/50" />
            </div>
            <p className="text-sm font-medium leading-relaxed text-[#422515]">{summary}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 arch-frame border border-[#A3713E] bg-[#E7CBA4]" />
              <div className="h-2 flex-1 bg-[#A3713E]/65" />
            </div>
            <div className="border border-[#A3713E]/60 bg-[#311B0E] p-4">
              <p className="font-serif text-lg italic text-[#E7CBA4]">{summary}</p>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs opacity-80">
        Drag slider or use arrow keys to compare
      </p>
    </div>
  );
}

export function BeforeAfterSlider({ data }: { data: ProjectBeforeAfter }) {
  const [position, setPosition] = useState(52);

  return (
    <div className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
          {data.title}
        </h3>
        <span className="text-xs font-semibold text-[#5C3924] tabular-nums">
          Split: {position}%
        </span>
      </div>

      <div className="relative h-[280px] sm:h-[310px] w-full overflow-hidden border border-[#3A1014]/35 select-none">
        {/* After layer (full background) */}
        <div className="absolute inset-0">
          <ComparisonVisualPlate
            variant={data.afterVariant}
            side="after"
            summary={data.afterSummary}
          />
        </div>

        {/* Before layer (clipped left portion) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ComparisonVisualPlate
            variant={data.beforeVariant}
            side="before"
            summary={data.beforeSummary}
          />
        </div>

        {/* Vertical divider handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#A3713E]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#A3713E] bg-[#3A1014] text-[#E7CBA4] shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible transparent range control spanning whole visual */}
        <input
          type="range"
          min={10}
          max={90}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before and after comparison slider: ${data.beforeLabel} versus ${data.afterLabel}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 text-xs text-[#422515] sm:grid-cols-2">
        <div>
          <strong className="text-[#3A1014]">Before — {data.beforeLabel}: </strong>
          <span>{data.beforeSummary}</span>
        </div>
        <div>
          <strong className="text-[#3A1014]">After — {data.afterLabel}: </strong>
          <span>{data.afterSummary}</span>
        </div>
      </div>
    </div>
  );
}
