import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  X,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ZOOM_LEVELS = [75, 100, 125, 150, 175] as const;

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [zoomIndex, setZoomIndex] = useState(1); // 100%
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  const zoom = ZOOM_LEVELS[zoomIndex];

  // Manage body scroll and Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  // Track viewer stage width for crisp fit-to-width rendering
  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(Math.max(280, el.clientWidth - 40));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen]);

  // Load the real PDF document directly via pdf.js (works reliably inside sandboxed iframes)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    setLoading(true);
    setError(null);
    setPageNum(1);
    setZoomIndex(1);

    const loadPdf = async () => {
      try {
        const res = await fetch(PROFILE.resumeUrl);
        if (!res.ok) {
          throw new Error(`Unable to fetch PDF (${res.status})`);
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({ data: buffer });
        loadedDoc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error('PDF preview failed:', err);
          setError('Unable to render the inline PDF preview.');
          setLoading(false);
        }
      }
    };

    void loadPdf();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
      if (loadingTask) {
        void loadingTask.destroy();
      } else if (loadedDoc) {
        void loadedDoc.cleanup();
      }
      setPdfDoc(null);
    };
  }, [isOpen]);

  // Render active page at current zoom and HiDPI resolution
  useEffect(() => {
    if (!isOpen || !pdfDoc || !canvasRef.current || containerWidth <= 0) return;
    let cancelled = false;

    const renderPage = async () => {
      try {
        setRendering(true);
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }

        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitWidth = Math.min(containerWidth, 1240);
        const cssScale = (fitWidth / baseViewport.width) * (zoom / 100);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const displayViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(displayViewport.width)}px`;
        canvas.style.height = `${Math.floor(displayViewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        const task = page.render({
          canvas,
          viewport: renderViewport,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (!cancelled) {
          renderTaskRef.current = null;
          setRendering(false);
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'RenderingCancelledException') {
          return;
        }
        if (!cancelled) {
          console.error('PDF page render failed:', err);
          setRendering(false);
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
    };
  }, [isOpen, pdfDoc, pageNum, zoom, containerWidth]);

  if (!isOpen) return null;

  const handlePrevPage = () => setPageNum((p) => Math.max(1, p - 1));
  const handleNextPage = () => setPageNum((p) => Math.min(numPages, p + 1));
  const handleZoomOut = () => setZoomIndex((idx) => Math.max(0, idx - 1));
  const handleZoomIn = () => setZoomIndex((idx) => Math.min(ZOOM_LEVELS.length - 1, idx + 1));
  const handleZoomReset = () => setZoomIndex(1);

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2.5 backdrop-blur-md sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative flex h-[92vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#1F1F2E] px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
                Curriculum Vitae
              </span>
              <span className="text-[#52525B]" aria-hidden="true">
                ·
              </span>
              <span className="truncate font-mono text-[11px] text-[#A1A1AA]">
                {PROFILE.resumeFilename}
              </span>
            </div>
            <h2
              id="resume-modal-title"
              className="mt-0.5 truncate text-lg font-bold text-white sm:text-xl"
            >
              {PROFILE.name} — Resume
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/60 text-[#A1A1AA] transition-colors hover:border-[#FC1D95]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Viewer Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1F2E] bg-[#050508] px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Page navigation */}
            <div className="inline-flex items-center gap-1 rounded-full border border-[#1F1F2E] bg-[#0A0A0F] p-0.5">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={pageNum <= 1 || !pdfDoc}
                aria-label="Previous page"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[68px] text-center font-mono text-[11px] font-medium tabular-nums text-white">
                {pageNum} / {numPages}
              </span>
              <button
                type="button"
                onClick={handleNextPage}
                disabled={pageNum >= numPages || !pdfDoc}
                aria-label="Next page"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Zoom controls */}
            <div className="inline-flex items-center gap-1 rounded-full border border-[#1F1F2E] bg-[#0A0A0F] p-0.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoomIndex === 0 || !pdfDoc}
                aria-label="Zoom out"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[46px] text-center font-mono text-[11px] font-medium tabular-nums text-white">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoomIndex === ZOOM_LEVELS.length - 1 || !pdfDoc}
                aria-label="Zoom in"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleZoomReset}
                disabled={!pdfDoc}
                aria-label="Reset zoom to 100%"
                title="Reset zoom"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1F1F2E] bg-[#0A0A0F] px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#00A3FE]/60 hover:text-[#00A3FE]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in New Tab
          </a>
        </div>

        {/* Scrollable PDF Canvas Stage */}
        <div
          ref={stageRef}
          className="relative min-h-0 flex-1 overflow-auto bg-[#050508] px-4 py-6 sm:px-6 lg:px-8"
        >
          {loading ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-[#00A3FE]" />
              <p className="text-sm font-medium text-[#D4D4D8]">Loading resume PDF...</p>
            </div>
          ) : error ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00A3FE]/35 bg-[#00A3FE]/10 text-[#00A3FE]">
                <FileText className="h-7 w-7" />
              </div>
              <div className="max-w-md space-y-1.5">
                <h3 className="text-base font-bold text-white">{error}</h3>
                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  Open <span className="font-mono text-white">{PROFILE.resumeFilename}</span> in a
                  new tab or download it directly below.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-rose inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open PDF in New Tab
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="btn-primary-neon inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
              </div>
            </div>
          ) : (
            <div className="flex min-w-full justify-center">
              <div className="relative inline-block overflow-hidden rounded-lg border border-[#1F1F2E] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                <canvas ref={canvasRef} className="block" />
                {rendering && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                    <Loader2 className="h-6 w-6 animate-spin text-[#00A3FE]" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F2E] bg-black/60 px-4 py-3.5 sm:px-6 lg:px-8">
          <p className="text-xs text-[#A1A1AA]">
            Having trouble viewing?{' '}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#00A3FE] underline-offset-2 hover:underline"
            >
              Open PDF in a new tab
            </a>
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="whitespace-nowrap rounded-full border border-[#1F1F2E] px-5 py-2 text-xs font-semibold text-[#D4D4D8] transition-colors hover:border-white/30 hover:text-white"
            >
              Close
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="btn-primary-neon btn-shimmer inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
