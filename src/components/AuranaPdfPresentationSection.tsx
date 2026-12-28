import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { AuranaDocumentAsset } from '../data/auranaData';

interface PdfJsModule {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: { url: string }) => {
    promise: Promise<PdfDocumentProxy>;
    destroy?: () => Promise<void>;
  };
}

interface PdfDocumentProxy {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfPageProxy>;
}

interface PdfPageProxy {
  getViewport: (params: { scale: number }) => { width: number; height: number };
  render: (params: {
    canvasContext: CanvasRenderingContext2D;
    viewport: { width: number; height: number };
  }) => { promise: Promise<void>; cancel: () => void };
}

const pdfPromiseCache = new Map<string, Promise<PdfDocumentProxy>>();

async function loadPdfDocument(url: string): Promise<PdfDocumentProxy> {
  const existing = pdfPromiseCache.get(url);
  if (existing) return existing;

  const loadPromise = (async () => {
    const pdfjsRaw = await import('pdfjs-dist');
    const pdfjs = pdfjsRaw as unknown as PdfJsModule;
    pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    return pdfjs.getDocument({ url }).promise;
  })();

  pdfPromiseCache.set(url, loadPromise);
  loadPromise.catch(() => {
    pdfPromiseCache.delete(url);
  });
  return loadPromise;
}

interface AuranaPdfPresentationSectionProps {
  documentAsset: AuranaDocumentAsset;
}

export const AuranaPdfPresentationSection: React.FC<AuranaPdfPresentationSectionProps> = ({
  documentAsset,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [previewReady, setPreviewReady] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [pdfDoc, setPdfDoc] = useState<PdfDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(documentAsset.pageCount);
  const [zoom, setZoom] = useState(1);
  const [loadingModal, setLoadingModal] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);

  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const activeRenderTaskRef = useRef<{ cancel: () => void } | null>(null);

  const closeModal = () => {
    setModalOpen(false);
    setZoom(1);
    requestAnimationFrame(() => {
      triggerButtonRef.current?.focus();
    });
  };

  // Observe card visibility so page-1 preview is only fetched when scrolled near Chapter 11
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCardVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCardVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Render live page-1 preview directly from the stored PDF
  useEffect(() => {
    if (!cardVisible) return;
    let cancelled = false;
    let task: { promise: Promise<void>; cancel: () => void } | null = null;

    loadPdfDocument(documentAsset.url)
      .then(async (doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        const page = await doc.getPage(1);
        if (cancelled || !previewCanvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 640;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = previewCanvasRef.current;
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        task = page.render({ canvasContext: ctx, viewport });
        await task.promise;
        if (!cancelled) {
          setPreviewReady(true);
        }
      })
      .catch(() => {
        // Keep the typographic fallback cleanly visible if PDF preview cannot render
      });

    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [cardVisible, documentAsset.url]);

  // Modal keyboard controls, body scroll lock, and lazy document fetch on open
  useEffect(() => {
    if (!modalOpen) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setPageNumber((prev) => Math.min(prev + 1, totalPages));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setPageNumber((prev) => Math.max(prev - 1, 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (!pdfDoc) {
      setLoadingModal(true);
      setRenderError(null);
      loadPdfDocument(documentAsset.url)
        .then((doc) => {
          setPdfDoc(doc);
          setTotalPages(doc.numPages);
          setLoadingModal(false);
        })
        .catch(() => {
          setRenderError('Unable to display the presentation inline in this browser.');
          setLoadingModal(false);
        });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, totalPages, pdfDoc, documentAsset.url]);

  // Render active PDF page inside the modal viewer
  useEffect(() => {
    if (!modalOpen || !pdfDoc) return;
    let cancelled = false;

    activeRenderTaskRef.current?.cancel();
    setLoadingModal(true);
    setRenderError(null);

    pdfDoc
      .getPage(pageNumber)
      .then(async (page) => {
        if (cancelled || !modalCanvasRef.current) return;
        const baseViewport = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const containerWidth = modalScrollRef.current
          ? Math.max(320, modalScrollRef.current.clientWidth - 48)
          : 1000;
        const containerHeight = modalScrollRef.current
          ? Math.max(240, modalScrollRef.current.clientHeight - 56)
          : 700;
        const fitScale = Math.min(
          containerWidth / baseViewport.width,
          containerHeight / baseViewport.height,
          2,
        );
        const renderScale = fitScale * zoom * dpr;
        const cssScale = fitScale * zoom;
        const renderViewport = page.getViewport({ scale: renderScale });
        const cssViewport = page.getViewport({ scale: cssScale });

        const canvas = modalCanvasRef.current;
        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        canvas.style.width = `${Math.round(cssViewport.width)}px`;
        canvas.style.height = `${Math.round(cssViewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const task = page.render({ canvasContext: ctx, viewport: renderViewport });
        activeRenderTaskRef.current = task;
        await task.promise;
        if (!cancelled) {
          setLoadingModal(false);
          modalScrollRef.current?.scrollTo({ top: 0, left: 0 });
        }
      })
      .catch((err: unknown) => {
        const isCancelled =
          err instanceof Error && err.name === 'RenderingCancelledException';
        if (!cancelled && !isCancelled) {
          setRenderError('Unable to display this page inline. Use Open in new tab or Download PDF.');
          setLoadingModal(false);
        }
      });

    return () => {
      cancelled = true;
      activeRenderTaskRef.current?.cancel();
    };
  }, [modalOpen, pdfDoc, pageNumber, zoom]);

  return (
    <>
      <article
        ref={cardRef}
        aria-labelledby="aurana-pdf-heading"
        className="mt-16 border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-8"
      >
        <div className="grid gap-6 md:grid-cols-12 md:items-center md:gap-8">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={`Open ${documentAsset.title}`}
            className="group relative flex aspect-[141/100] w-full items-center justify-center overflow-hidden border border-[#D9C6AF] bg-white text-center transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F2] md:col-span-5"
          >
            <canvas
              ref={previewCanvasRef}
              aria-hidden="true"
              className={`h-full w-full object-contain transition-opacity duration-300 ${
                previewReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {!previewReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EFE8DB] p-6">
                <FileText className="h-7 w-7 text-[#747956]" aria-hidden="true" />
                <span
                  className="mt-3 text-2xl tracking-[0.22em] uppercase text-[#382419]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  AURANA
                </span>
                <span className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
                  Brand Identity Presentation
                </span>
              </div>
            )}
          </button>

          <div className="md:col-span-7">
            <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#747956]">
              {documentAsset.label}
            </p>
            <h3
              id="aurana-pdf-heading"
              className="mt-2 text-2xl font-medium text-[#382419] sm:text-3xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {documentAsset.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-[14px] leading-[1.7] text-[#5D4B3D]">
              {documentAsset.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                ref={triggerButtonRef}
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 bg-[#444B35] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F7F3EA] transition-colors hover:bg-[#382419] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F2]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Presentation</span>
              </button>
              <a
                href={documentAsset.url}
                download={documentAsset.downloadFileName}
                className="inline-flex items-center gap-2 border border-[#382419] bg-[#F7F3EA] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#382419] transition-colors hover:bg-[#382419] hover:text-[#F7F3EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F2]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
            <p className="mt-3">
              <a
                href={documentAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#747956] underline underline-offset-4 transition-colors hover:text-[#382419]"
              >
                <span>Open PDF in new tab</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </article>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={documentAsset.title}
          className="fixed inset-0 z-50 flex flex-col bg-[#221812]/96 text-[#F7F3EA]"
          onClick={closeModal}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F3EA]/15 px-4 py-3.5 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#D9C6AF]">
                Page {pageNumber} of {totalPages} · {documentAsset.label}
              </p>
              <h3
                className="truncate text-base font-medium text-[#F7F3EA] sm:text-lg"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {documentAsset.title}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 0.75}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] transition-colors hover:border-[#F7F3EA] disabled:opacity-40"
                aria-label="Zoom out presentation"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] transition-colors hover:border-[#F7F3EA] disabled:opacity-40"
                aria-label="Zoom in presentation"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={documentAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 border border-[#F7F3EA]/25 px-3 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] transition-colors hover:border-[#F7F3EA]"
                aria-label="Open PDF in new tab"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">New tab</span>
              </a>
              <a
                href={documentAsset.url}
                download={documentAsset.downloadFileName}
                className="inline-flex h-9 items-center gap-1.5 border border-[#F7F3EA]/25 px-3 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] transition-colors hover:border-[#F7F3EA]"
                aria-label="Download PDF"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Download</span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] transition-colors hover:border-[#F7F3EA]"
                aria-label="Close presentation viewer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={modalScrollRef}
            className="relative flex flex-1 items-center justify-center overflow-auto bg-[#2E231C] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {renderError ? (
              <div className="max-w-md border border-[#F7F3EA]/20 bg-[#221812] p-6 text-center">
                <p className="text-sm text-[#E9DFCE]">{renderError}</p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={documentAsset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#444B35] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF in new tab</span>
                  </a>
                  <a
                    href={documentAsset.url}
                    download={documentAsset.downloadFileName}
                    className="inline-flex items-center gap-2 border border-[#F7F3EA]/35 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative m-auto flex items-center justify-center">
                <canvas
                  ref={modalCanvasRef}
                  aria-label={`${documentAsset.title}, page ${pageNumber} of ${totalPages}`}
                  className="block max-w-none bg-[#FBF8F2] shadow-2xl"
                />
                {loadingModal && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#2E231C]/40">
                    <span className="border border-[#F7F3EA]/25 bg-[#221812]/90 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E9DFCE]">
                      Loading page {pageNumber}…
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F7F3EA]/15 px-4 py-3 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              disabled={pageNumber <= 1}
              className="inline-flex items-center gap-1.5 border border-[#F7F3EA]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] transition-colors hover:border-[#F7F3EA] disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#E9DFCE]">
              <label htmlFor="aurana-pdf-page-select" className="text-[11px] uppercase tracking-[0.12em] text-[#D9C6AF]">
                Page
              </label>
              <select
                id="aurana-pdf-page-select"
                value={pageNumber}
                onChange={(e) => setPageNumber(Number(e.target.value))}
                className="border border-[#F7F3EA]/25 bg-[#221812] px-2.5 py-1.5 text-xs text-[#F7F3EA] focus:border-[#D9C6AF] focus:outline-none"
              >
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
              <span className="text-[#D9C6AF]">/ {totalPages}</span>
            </div>

            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.min(totalPages, p + 1))}
              disabled={pageNumber >= totalPages}
              className="inline-flex items-center gap-1.5 border border-[#F7F3EA]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] transition-colors hover:border-[#F7F3EA] disabled:opacity-35"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
