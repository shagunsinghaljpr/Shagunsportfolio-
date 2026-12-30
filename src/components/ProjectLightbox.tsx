import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectGalleryItem } from '../data/projectTemplates';
import { GalleryItemMedia } from './ProjectArtwork';
import { computeFocalZoomPan } from '../utils/viewerMath';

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
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const prevIndexRef = useRef<number | null>(activeIndex);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const zoomAreaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeIndex !== null && prevIndexRef.current !== null && activeIndex !== prevIndexRef.current) {
      setSlideDir(activeIndex > prevIndexRef.current ? 'next' : 'prev');
    }
    prevIndexRef.current = activeIndex;
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDragging(false);
  }, [activeIndex]);

  const applyZoom = (nextZoom: number, clientX?: number, clientY?: number) => {
    const clamped = Math.min(2.5, Math.max(1, Number(nextZoom.toFixed(2))));
    if (clamped <= 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const el = zoomAreaRef.current;
    if (el && clientX !== undefined && clientY !== undefined) {
      const rect = el.getBoundingClientRect();
      setPan((prev) => computeFocalZoomPan(clientX, clientY, rect, zoom, clamped, prev));
    }
    setZoom(clamped);
  };

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        setSlideDir('next');
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        setSlideDir('prev');
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyZoom(zoom + 0.5);
      } else if (e.key === '-') {
        e.preventDefault();
        applyZoom(zoom - 0.5);
      } else if (e.key === '0') {
        e.preventDefault();
        applyZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, zoom, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null || typeof document === 'undefined') return null;

  const activeItem = items[activeIndex];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen gallery view: ${activeItem.title}`}
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative flex w-full max-w-5xl flex-col border border-[#A3713E]/60 bg-[#FBF6EE] p-4 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#5C3924] tabular-nums">
              Gallery Frame {activeIndex + 1} / {items.length}
            </p>
            <h3 className="truncate font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              {activeItem.title}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={zoom <= 1}
              onClick={() => applyZoom(zoom - 0.5)}
              aria-label="Zoom out gallery frame"
              className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4] disabled:opacity-40 transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center font-sans text-xs font-semibold tabular-nums text-[#3A1014]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              disabled={zoom >= 2.5}
              onClick={() => applyZoom(zoom + 0.5)}
              aria-label="Zoom in gallery frame"
              className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4] disabled:opacity-40 transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => applyZoom(1)}
                aria-label="Reset gallery zoom"
                className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen gallery"
              className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#3A1014] hover:text-[#E7CBA4] transition-colors shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={zoomAreaRef}
          data-focal-zoom-area
          style={{
            cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
            touchAction: zoom > 1 ? 'none' : 'pan-y',
          }}
          onDoubleClick={(e) => {
            if (zoom > 1) applyZoom(1);
            else applyZoom(1.75, e.clientX, e.clientY);
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            dragRef.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
          }}
          onPointerMove={(e) => {
            if (!dragging || !dragRef.current) return;
            setPan({
              x: dragRef.current.ox + (e.clientX - dragRef.current.x),
              y: dragRef.current.oy + (e.clientY - dragRef.current.y),
            });
          }}
          onPointerUp={(e) => {
            if (!dragging) return;
            try {
              e.currentTarget.releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
            setDragging(false);
            dragRef.current = null;
          }}
          className="mt-4 flex max-h-[68vh] items-center justify-center overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9] select-none"
        >
          <div
            key={activeIndex}
            className={`h-[46vh] sm:h-[58vh] w-full ${
              slideDir === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
            }`}
          >
            <div
              className="h-full w-full"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <GalleryItemMedia item={activeItem} className="object-contain bg-[#F7EFE2]" />
            </div>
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
                onClick={() => {
                  setSlideDir('prev');
                  onSelectIndex((activeIndex - 1 + items.length) % items.length);
                }}
                className="elastic-icon-btn inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSlideDir('next');
                  onSelectIndex((activeIndex + 1) % items.length);
                }}
                className="elastic-icon-btn inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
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
