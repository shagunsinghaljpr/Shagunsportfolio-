import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SIX_STEP_PRESENTATION, getGalleryByPosition } from '../data/auranaCaseStudyData';

interface AuranaPresentationModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuranaPresentationModal: React.FC<AuranaPresentationModalProps> = ({
  open,
  onClose,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setStepIdx(0);
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setStepIdx((i) => Math.min(SIX_STEP_PRESENTATION.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const slide = SIX_STEP_PRESENTATION[stepIdx];
  const art = getGalleryByPosition(slide.artworkPos);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AURANA Six-Step Campaign Presentation"
      className="fixed inset-0 z-50 flex flex-col bg-[#221812]/96 text-[#F7F3EA]"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between border-b border-[#F7F3EA]/15 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#D9C6AF]">
            Step {slide.step} of {SIX_STEP_PRESENTATION.length} · Campaign Presentation (no autoplay)
          </p>
          <h2
            className="mt-0.5 text-xl font-medium text-[#F7F3EA]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {slide.title}
          </h2>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Exit presentation"
          className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/30 text-[#F7F3EA] hover:border-[#F7F3EA]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex flex-1 items-center justify-center overflow-auto px-5 py-8 sm:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid w-full max-w-5xl gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            {art && (
              <div className="mx-auto max-w-[400px] border border-[#F7F3EA]/20 bg-[#FBF8F2] p-3">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                  <img
                    src={art.imageUrl}
                    alt={art.altText}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="md:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9C6AF]">
              SELF-INITIATED CONCEPT PROJECT
            </p>
            <h3
              className="mt-3 text-2xl leading-snug font-medium text-[#F7F3EA] sm:text-3xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {slide.takeaway}
            </h3>
            <p className="mt-4 text-sm leading-[1.8] text-[#E9DFCE]">{slide.body}</p>
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t border-[#F7F3EA]/15 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          disabled={stepIdx === 0}
          className="inline-flex items-center gap-1.5 border border-[#F7F3EA]/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className="hidden gap-1.5 sm:flex">
          {SIX_STEP_PRESENTATION.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStepIdx(idx)}
              aria-label={`Go to step ${s.step}: ${s.title}`}
              className={`h-2.5 w-6 transition-colors ${
                idx === stepIdx ? 'bg-[#D9C6AF]' : 'bg-[#F7F3EA]/25 hover:bg-[#F7F3EA]/50'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            stepIdx < SIX_STEP_PRESENTATION.length - 1
              ? setStepIdx((i) => i + 1)
              : onClose()
          }
          className="inline-flex items-center gap-1.5 bg-[#899A7E] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171716] hover:bg-[#D9C6AF]"
        >
          <span>{stepIdx < SIX_STEP_PRESENTATION.length - 1 ? 'Next' : 'Finish'}</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
