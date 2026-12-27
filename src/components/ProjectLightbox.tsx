import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectGalleryItem } from '../data/projectTemplates';
import { GalleryItemMedia } from './ProjectArtwork';

interface ProjectLightboxProps {
  items: ProjectGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: ProjectLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null || typeof document === 'undefined') return null;

  const activeItem = items[activeIndex];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen gallery view: ${activeItem.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="animate-case-study-enter relative flex w-full max-w-5xl flex-col border border-[#A3713E]/60 bg-[#FBF6EE] p-4 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-3">
          <div>
            <p className="text-xs font-semibold text-[#5C3924] tabular-nums">
              Gallery Frame {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              {activeItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen gallery"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#3A1014] hover:text-[#E7CBA4] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex max-h-[68vh] items-center justify-center overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]">
          <div className="h-[46vh] sm:h-[58vh] w-full">
            <GalleryItemMedia item={activeItem} className="object-contain bg-[#F7EFE2]" />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#422515]">
            {activeItem.caption}
          </p>

          {items.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                className="inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                className="inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
