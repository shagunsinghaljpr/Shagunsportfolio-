import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { AiModuleData } from '../data/projectTemplates';

const PIPELINE_STAGES = [
  'Research',
  'Ideation',
  'Prompt Development',
  'AI Output',
  'Human Refinement',
  'Final Creative',
] as const;

/**
 * Section 12 AI Tools & Automation Visualization:
 * 6-stage transparent pipeline + expandable prompt specification viewer.
 */
export function AiWorkflowVisualizer({ data }: { data: AiModuleData }) {
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [promptExpanded, setPromptExpanded] = useState(false);

  const stepDetail =
    data.workflowSteps[selectedStage] ??
    data.workflowSteps[data.workflowSteps.length - 1] ??
    'Human editorial verification applied cleanly.';

  return (
    <section
      aria-labelledby="ai-workflow-heading"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[#A3713E]/30 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#A3713E]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              AI-Assisted Direction &amp; Human Quality Control
            </p>
            <h2
              id="ai-workflow-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
            >
              Interactive 6-Stage AI Workflow
            </h2>
          </div>
        </div>
        <span className="text-xs font-semibold text-[#5C3924]">
          Transparent disclosure · No unverified productivity claims
        </span>
      </div>

      {/* Interactive 6-Stage Pipeline Steps */}
      <div
        role="group"
        aria-label="AI creative workflow stages"
        className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {PIPELINE_STAGES.map((stage, idx) => {
          const isSelected = selectedStage === idx;
          return (
            <button
              key={stage}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedStage(idx)}
              className={`btn-press flex flex-col items-start border px-3 py-3 text-left transition-colors ${
                isSelected
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014]'
              }`}
            >
              <span
                className={`text-[11px] font-semibold tabular-nums ${
                  isSelected ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'
                }`}
              >
                0{idx + 1}
              </span>
              <span className="mt-0.5 text-xs font-semibold leading-snug">{stage}</span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Output Note */}
      <div
        key={selectedStage}
        className="animate-perspective-fade mt-4 border border-[#A3713E]/35 bg-[#F7EFE2] p-4 sm:p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
          Stage 0{selectedStage + 1} · {PIPELINE_STAGES[selectedStage]}
        </p>
        <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-[#3A1014]">
          {stepDetail}
        </p>
      </div>

      {/* Full Case Structure Grid (Problem, Why AI, Initial Output, Human Refinement, Limitations) */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 text-sm text-[#422515]">
        <div className="space-y-3 border border-[#A3713E]/25 bg-[#F7EFE2] p-5">
          <p>
            <strong className="text-[#3A1014]">01 · Problem: </strong>
            {data.problemStatement}
          </p>
          {data.whyAi && (
            <p>
              <strong className="text-[#3A1014]">02 · Why AI?: </strong>
              {data.whyAi}
            </p>
          )}
          <p>
            <strong className="text-[#3A1014]">03 · Tool Selection: </strong>
            {data.toolSelection}
          </p>
          <p>
            <strong className="text-[#3A1014]">04 · Prompt Approach: </strong>
            {data.promptEngineering}
          </p>
        </div>

        <div className="space-y-3 border border-[#A3713E]/25 bg-[#F7EFE2] p-5">
          <p>
            <strong className="text-[#3A1014]">06 · Initial AI Output: </strong>
            {data.initialOutput}
          </p>
          <p>
            <strong className="text-[#3A1014]">07 · Human Refinement: </strong>
            {data.humanRefinement}
          </p>
          <p>
            <strong className="text-[#3A1014]">08 · Final Result: </strong>
            {data.finalResult}
          </p>
          <p>
            <strong className="text-[#3A1014]">09–10 · Limitations &amp; Learnings: </strong>
            {data.limitationsLearnings}
          </p>
        </div>
      </div>

      {/* Expandable Prompt Specification Viewer */}
      {data.promptText && (
        <div className="mt-5 border border-[#A3713E]/40 bg-[#F7EFE2]">
          <button
            type="button"
            aria-expanded={promptExpanded}
            onClick={() => setPromptExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-[#3A1014] hover:bg-[#EFE0C9]/70 transition-colors"
          >
            <span>Inspect Actual Prompt Structure &amp; Guardrails</span>
            {promptExpanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {promptExpanded && (
            <div className="animate-perspective-fade border-t border-[#A3713E]/25 bg-[#311B0E] p-4 font-mono text-xs leading-relaxed text-[#E7CBA4]">
              {data.promptText}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
