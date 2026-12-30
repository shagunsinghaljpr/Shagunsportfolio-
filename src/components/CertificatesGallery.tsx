import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATES_REGISTRY,
  getActiveCertifications,
  type CertificateEntry,
} from '../data/certificatesData';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { computeFocalZoomPan } from '../utils/viewerMath';

/**
 * Unified Certifications section.
 * Displays one "Certifications" heading and one responsive grid of relevant,
 * non-expired, non-duplicate credentials with a zoomable modal viewer, Escape
 * close, and focus restoration. All 23 source records remain preserved in
 * `src/data/certificatesData.ts`.
 */
export function CertificatesGallery() {
  const [selectedCert, setSelectedCert] = useState<CertificateEntry | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const zoomAreaRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeCertifications = useMemo(
    () => getActiveCertifications(CERTIFICATES_REGISTRY),
    [],
  );

  const openModal = (cert: CertificateEntry, triggerEl: HTMLButtonElement) => {
    returnFocusRef.current = triggerEl;
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    window.requestAnimationFrame(() => {
      returnFocusRef.current?.focus();
    });
  };

  const handleFocalZoom = (nextZoom: number, clientX?: number, clientY?: number) => {
    const clamped = Math.min(2.5, Math.max(1, Number(nextZoom.toFixed(2))));
    if (clamped <= 1) {
      setZoomLevel(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const el = zoomAreaRef.current;
    if (el && clientX !== undefined && clientY !== undefined) {
      const rect = el.getBoundingClientRect();
      setPan((prev) => computeFocalZoomPan(clientX, clientY, rect, zoomLevel, clamped, prev));
    }
    setZoomLevel(clamped);
  };

  useEffect(() => {
    if (!selectedCert) return;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleFocalZoom(zoomLevel + 0.25);
      } else if (e.key === '-') {
        e.preventDefault();
        handleFocalZoom(zoomLevel - 0.25);
      } else if (e.key === '0') {
        e.preventDefault();
        handleFocalZoom(1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCert, zoomLevel]);

  return (
    <section
      id="section-education-certifications"
      aria-labelledby="certifications-heading"
      className="mt-14 border-t border-[#B79E8C]/45 pt-12"
    >
      <div className="max-w-2xl">
        <h3
          id="certifications-heading"
          className="font-serif text-3xl font-semibold tracking-tight text-[#5B0F1A] sm:text-4xl"
        >
          Certifications
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[#6B4E42]">
          Relevant credentials and formal qualifications in design, digital marketing,
          analytics, and computer applications.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {activeCertifications.map((cert) => {
          const resolved = resolveUploadedAsset(cert.assetFileName);
          const isPdf = cert.assetFileName?.toLowerCase().endsWith('.pdf');
          const hasImagePreview = Boolean(resolved.url && !isPdf);

          return (
            <article
              key={cert.id}
              className="flex flex-col justify-between border border-[#B79E8C]/55 bg-[#F7F3EE] shadow-[0_6px_18px_-12px_rgba(59,42,36,0.28)] transition-colors hover:border-[#5B0F1A]/55"
            >
              <div>
                {/* Credential Artwork or Clean Title-Only Plate */}
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#B79E8C]/45 bg-[#EFE8DF] p-4">
                  {hasImagePreview && resolved.url ? (
                    <img
                      src={resolved.url}
                      alt={`${cert.title} certificate preview`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center border border-[#B79E8C]/50 bg-[#5B0F1A] px-6 py-5 text-center text-[#F7F3EE]">
                      <Award className="h-6 w-6 text-[#E7CBA4]" aria-hidden="true" />
                      <p className="mt-3 max-w-sm font-serif text-lg font-semibold leading-snug sm:text-xl">
                        {cert.title}
                      </p>
                      <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#E7CBA4]">
                        {cert.completionDate}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B4E42]">
                    <span>{cert.issuer}</span>
                    <span className="normal-case tracking-normal text-[#3B2A24]">
                      {cert.completionDate}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#5B0F1A]">
                    {cert.title}
                  </h4>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#3B2A24] sm:text-sm">
                    {cert.summary}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-3 font-mono text-[11px] text-[#6B4E42]">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#B79E8C]/35 px-5 py-3.5 sm:px-6">
                <button
                  type="button"
                  onClick={(e) => openModal(cert, e.currentTarget)}
                  className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 font-sans text-xs font-semibold text-[#F7F3EE] transition-colors hover:bg-[#3B2A24]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>

                {resolved.url && (
                  <a
                    href={resolved.url}
                    download
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3.5 py-2 font-sans text-xs font-semibold text-[#5B0F1A] transition-colors hover:bg-[#EFE8DF]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                )}

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3.5 py-2 font-sans text-xs font-semibold text-[#5B0F1A] transition-colors hover:bg-[#EFE8DF]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Readable Zoomable Certificate Viewer Modal */}
      {selectedCert &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate viewer: ${selectedCert.title}`}
            className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#231612]/92 p-4 sm:p-8"
            onClick={closeModal}
          >
            <div
              className="animate-modal-panel flex w-full max-w-4xl flex-col border border-[#B79E8C]/70 bg-[#F7F3EE] p-5 shadow-2xl sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B79E8C]/40 pb-3">
                <div>
                  <p className="font-sans text-xs font-semibold text-[#6B4E42]">
                    {selectedCert.issuer} · {selectedCert.completionDate}
                  </p>
                  <h4 className="font-serif text-xl font-semibold text-[#5B0F1A] sm:text-2xl">
                    {selectedCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Zoom out certificate"
                    disabled={zoomLevel <= 1}
                    onClick={() => handleFocalZoom(zoomLevel - 0.25)}
                    className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#5B0F1A]/35 bg-[#EFE8DF] text-[#5B0F1A] hover:bg-[#E7CBA4]/50 disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.2rem] text-center font-sans text-xs font-semibold tabular-nums text-[#3B2A24]">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in certificate"
                    disabled={zoomLevel >= 2.5}
                    onClick={() => handleFocalZoom(zoomLevel + 0.25)}
                    className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#5B0F1A]/35 bg-[#EFE8DF] text-[#5B0F1A] hover:bg-[#E7CBA4]/50 disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  {zoomLevel > 1 && (
                    <button
                      type="button"
                      aria-label="Reset certificate zoom"
                      onClick={() => handleFocalZoom(1)}
                      className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#5B0F1A]/35 bg-[#EFE8DF] text-[#5B0F1A] hover:bg-[#E7CBA4]/50"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE] hover:bg-[#3B2A24]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                ref={zoomAreaRef}
                data-focal-zoom-area
                style={{
                  cursor: zoomLevel > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
                  touchAction: zoomLevel > 1 ? 'none' : 'pan-y',
                }}
                onDoubleClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest('a, iframe, button')) return;
                  if (zoomLevel > 1) handleFocalZoom(1);
                  else handleFocalZoom(1.75, e.clientX, e.clientY);
                }}
                onPointerDown={(e) => {
                  if (zoomLevel <= 1) return;
                  const target = e.target as HTMLElement;
                  if (target.closest('a, iframe, button')) return;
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
                className="mt-4 max-h-[66vh] overflow-hidden border border-[#B79E8C]/40 bg-[#EFE8DF] p-4 select-none"
              >
                {(() => {
                  const resolved = resolveUploadedAsset(selectedCert.assetFileName);
                  const isPdf = selectedCert.assetFileName?.toLowerCase().endsWith('.pdf');
                  if (resolved.url && !isPdf) {
                    return (
                      <div className="flex justify-center">
                        <img
                          src={resolved.url}
                          alt={selectedCert.title}
                          draggable={false}
                          style={{
                            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomLevel})`,
                            transformOrigin: 'center center',
                            transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                          className="max-h-[58vh] object-contain"
                        />
                      </div>
                    );
                  }
                  if (resolved.url && isPdf) {
                    return (
                      <div className="space-y-4">
                        <div className="aspect-[4/3] w-full overflow-hidden border border-[#B79E8C]/50 bg-white">
                          <iframe
                            src={`${resolved.url}#view=FitH`}
                            title={selectedCert.title}
                            className="h-full w-full border-0"
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                          <a
                            href={resolved.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#5B0F1A] px-4 py-2 font-sans text-xs font-semibold text-[#F7F3EE] hover:bg-[#3B2A24]"
                          >
                            <span>Open Official PDF</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={resolved.url}
                            download
                            className="inline-flex items-center gap-2 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-4 py-2 font-sans text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE8DF]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download PDF</span>
                          </a>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div
                      style={{
                        transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomLevel})`,
                        transformOrigin: 'center center',
                        transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="mx-auto max-w-xl border border-[#B79E8C]/55 bg-[#5B0F1A] p-8 text-center text-[#F7F3EE]"
                    >
                      <Award className="mx-auto h-10 w-10 text-[#E7CBA4]" aria-hidden="true" />
                      <h5 className="mt-4 font-serif text-2xl font-semibold">
                        {selectedCert.title}
                      </h5>
                      <p className="mt-2 font-sans text-xs uppercase tracking-[0.18em] text-[#E7CBA4]">
                        {selectedCert.issuer}
                      </p>
                      <p className="mt-2 font-sans text-xs text-[#F7F3EE]/85">
                        {selectedCert.completionDate}
                      </p>
                      <p className="mt-4 font-sans text-sm leading-relaxed text-[#F7F3EE]/95">
                        {selectedCert.summary}
                      </p>
                      {selectedCert.skills.length > 0 && (
                        <p className="mt-4 font-sans text-xs text-[#E7CBA4]">
                          {selectedCert.skills.join(' · ')}
                        </p>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
