import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATES_REGISTRY,
  filterCertificatesByCategory,
  getAvailableCertificateCategories,
  type CertificateCategory,
  type CertificateEntry,
} from '../data/certificatesData';
import { EDUCATION_RECORDS } from '../data/skillsToolsData';
import { resolveUploadedAsset } from '../utils/uploadedAssets';

/**
 * Section 15: Education, Certifications & Achievements
 * Features interactive category filters, certificate artwork resolution from
 * `src/assets/uploads/`, zoomable modal preview, Escape key close, and
 * full focus restoration (Motion #16).
 */
export function CertificatesGallery() {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>('All Credentials');
  const [selectedCert, setSelectedCert] = useState<CertificateEntry | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const availableCategories = useMemo(
    () => getAvailableCertificateCategories(CERTIFICATES_REGISTRY),
    [],
  );

  const filteredCerts = useMemo(
    () => filterCertificatesByCategory(CERTIFICATES_REGISTRY, activeCategory),
    [activeCategory],
  );

  const openModal = (cert: CertificateEntry, triggerEl: HTMLButtonElement) => {
    returnFocusRef.current = triggerEl;
    setZoomLevel(1);
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
    window.requestAnimationFrame(() => {
      returnFocusRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedCert) return;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCert]);

  return (
    <div id="section-education-certifications" className="mt-14 border-t border-[#A3713E]/35 pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide text-[#5C3924]">
            <GraduationCap className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
            <span>Education &amp; Certifications</span>
          </p>
          <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
            Academic foundations &amp; verified credentials
          </h3>
        </div>
        <p className="text-xs font-medium text-[#5C3924]">
          Original certificate scans mount automatically once added to workspace uploads
        </p>
      </div>

      {/* Education Strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {EDUCATION_RECORDS.map((edu) => (
          <article
            key={edu.id}
            className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-[#5C3924]">{edu.location}</span>
              <span
                className={
                  edu.status === 'Currently Pursuing'
                    ? 'bg-[#3A1014] px-2 py-0.5 text-[11px] text-[#E7CBA4]'
                    : 'text-[#3A1014]'
                }
              >
                {edu.status}
              </span>
            </div>
            <h4 className="mt-2 font-serif text-lg font-semibold text-[#3A1014]">
              {edu.degree}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#422515]">{edu.focus}</p>
          </article>
        ))}
      </div>

      {/* Certificate Filter Buttons */}
      <div
        role="group"
        aria-label="Filter certifications by discipline"
        className="mt-8 flex flex-wrap gap-2"
      >
        {availableCategories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(category)}
              className={`btn-press min-h-[38px] border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Certificates Lists grouped by section */}
      {(() => {
        const renderCertCard = (cert: CertificateEntry) => {
          const resolved = resolveUploadedAsset(cert.assetFileName);
          const isPdf = cert.assetFileName?.toLowerCase().endsWith('.pdf');
          const hasImagePreview = Boolean(resolved.url && !isPdf);

          return (
            <article
              key={cert.id}
              className="project-card-frame flex flex-col justify-between border border-[#A3713E]/40 bg-[#F7EFE2]"
            >
              <div>
                {/* Credential Thumbnail */}
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#A3713E]/30 bg-[#EFE0C9] p-4">
                  {hasImagePreview && resolved.url ? (
                    <img
                      src={resolved.url}
                      alt={`${cert.title} certificate preview`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center border border-[#A3713E]/45 bg-[#3A1014] p-4 text-center text-[#E7CBA4]">
                      <Award className="h-7 w-7 text-[#A3713E]" aria-hidden="true" />
                      <p className="mt-2 font-serif text-base font-semibold leading-snug">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#E7CBA4]/80">
                        {isPdf ? 'Official PDF Credential' : 'Credential Scan Slot Prepared'}
                      </p>
                    </div>
                  )}
                  {cert.isPast && (
                    <span className="absolute top-3 right-3 rounded border border-[#3A1014]/40 bg-[#3A1014] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#E7CBA4] shadow">
                      Expired
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#5C3924]">
                    <span>{cert.category}</span>
                    <span className={cert.isPast ? 'text-[#8C4A32]' : ''}>{cert.completionDate}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#3A1014]">
                    {cert.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[#5C3924]">{cert.issuer}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#422515]">{cert.summary}</p>
                  <p className="mt-3 text-[11px] font-medium text-[#5C3924]">
                    <strong className="text-[#3A1014]">Skills: </strong>
                    {cert.skills.join(' · ')}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-1 font-mono text-[11px] text-[#5C3924]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#A3713E]/25 px-5 py-3.5">
                <button
                  type="button"
                  onClick={(e) => openModal(cert, e.currentTarget)}
                  className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-3.5 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>

                {resolved.url && (
                  <a
                    href={resolved.url}
                    download
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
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
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        };

        const groupOrder = [
          'Professional Learning',
          'Publications',
          'Open Mic',
          'Academic Quizzes',
          'National Initiatives',
          'Past certifications',
        ];

        const groupDescriptions: Record<string, string> = {
          'Professional Learning': 'Advanced diplomas and professional training certificates earned by Shagun Singhal.',
          'Publications': 'Anthology contributions and published literary works featuring Shagun Singhal as a contributing writer.',
          'Open Mic': 'Certificates of participation and performance recognition from open mic events.',
          'Academic Quizzes': 'Participation certificates in institutional knowledge quizzes and awareness campaigns.',
          'National Initiatives': 'Recognition and participation in government-led national campaigns and initiatives.',
          'Past certifications': 'Historical professional credentials from HubSpot Academy and Semrush Academy that have expired according to printed validity dates.',
        };

        const groupsMap = new Map<string, CertificateEntry[]>();
        for (const cert of filteredCerts) {
          const g = cert.group || 'Professional Learning';
          if (!groupsMap.has(g)) groupsMap.set(g, []);
          groupsMap.get(g)!.push(cert);
        }

        return (
          <div key={activeCategory} className="mt-8 space-y-12">
            {groupOrder.map((groupName) => {
              const items = groupsMap.get(groupName);
              if (!items || items.length === 0) return null;
              return (
                <div key={groupName} className="space-y-6">
                  <div className="border-b border-[#A3713E]/30 pb-3">
                    <h4 className="font-serif text-2xl font-semibold text-[#3A1014]">
                      {groupName}
                    </h4>
                    {groupDescriptions[groupName] && (
                      <p className="mt-1 text-xs font-medium text-[#5C3924]">
                        {groupDescriptions[groupName]}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {items.map(renderCertCard)}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}

      {/* Motion #16: Readable Zoomable Certificate Viewer Modal */}
      {selectedCert &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate viewer: ${selectedCert.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/92 p-4 sm:p-8"
            onClick={closeModal}
          >
            <div
              className="animate-case-study-enter flex w-full max-w-4xl flex-col border border-[#A3713E]/60 bg-[#FBF6EE] p-5 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-3">
                <div>
                  <p className="text-xs font-semibold text-[#5C3924]">
                    {selectedCert.issuer} · {selectedCert.completionDate}
                  </p>
                  <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                    {selectedCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Zoom out certificate"
                    onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.2rem] text-center text-xs font-semibold tabular-nums text-[#3A1014]">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in certificate"
                    onClick={() => setZoomLevel((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 max-h-[66vh] overflow-auto border border-[#A3713E]/30 bg-[#EFE0C9] p-4">
                {(() => {
                  const resolved = resolveUploadedAsset(selectedCert.assetFileName);
                  const isPdf = selectedCert.assetFileName?.toLowerCase().endsWith('.pdf');
                  if (resolved.url && !isPdf) {
                    return (
                      <div className="flex justify-center">
                        <img
                          src={resolved.url}
                          alt={selectedCert.title}
                          style={{
                            transform: `scale(${zoomLevel})`,
                            transformOrigin: 'top center',
                            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                          className="max-h-[58vh] object-contain"
                        />
                      </div>
                    );
                  }
                  if (resolved.url && isPdf) {
                    return (
                      <div className="space-y-4">
                        <div className="aspect-[4/3] w-full overflow-hidden border border-[#A3713E]/40 bg-white">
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
                            className="inline-flex items-center gap-2 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                          >
                            <span>Open Official PDF</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={resolved.url}
                            download
                            className="inline-flex items-center gap-2 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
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
                        transform: `scale(${zoomLevel})`,
                        transformOrigin: 'top center',
                        transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      className="mx-auto max-w-xl border border-[#A3713E]/55 bg-[#3A1014] p-8 text-center text-[#E7CBA4]"
                    >
                      <Award className="mx-auto h-10 w-10 text-[#A3713E]" aria-hidden="true" />
                      <h5 className="mt-4 font-serif text-2xl font-semibold">
                        {selectedCert.title}
                      </h5>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#E7CBA4]/80">
                        {selectedCert.issuer}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#F7EFE2]">
                        {selectedCert.summary}
                      </p>
                      <p className="mt-4 text-xs text-[#E7CBA4]/85">
                        Verified Competencies: {selectedCert.skills.join(' · ')}
                      </p>
                      {resolved.url && isPdf && (
                        <a
                          href={resolved.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 bg-[#E7CBA4] px-4 py-2 text-xs font-semibold text-[#3A1014]"
                        >
                          <span>Open Official PDF</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
