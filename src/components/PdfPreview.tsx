import { useEffect, useRef, useState } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type PDFDocumentLoadingTask,
  type RenderTask,
} from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { meetingTranslations } from "../translations/meeting";
import type { MeetingDocument } from "../types/meeting";
import type { Language } from "../types/service";

GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfPreview({
  document,
  language,
}: {
  document: MeetingDocument;
  language: Language;
}) {
  const labels = meetingTranslations[language];
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageText, setPageText] = useState("");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [textFailed, setTextFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [width, setWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let task: PDFDocumentLoadingTask | undefined;
    setPdf(null);
    setPageNumber(1);
    setLoading(true);
    setFailed(false);
    setTextFailed(false);
    setPageText("");

    async function loadPdf() {
      try {
        const response = await fetch(document.url, {
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(30_000),
          ]),
          credentials: "omit",
        });
        if (!response.ok) throw new Error(`PDF returned HTTP ${response.status}`);
        const data = await response.arrayBuffer();
        if (!active) return;
        task = getDocument({ data });
        const loaded = await task.promise;
        if (active) setPdf(loaded);
      } catch (error) {
        if (active) {
          console.error("PDF preview loading failed.", {
            type: error instanceof Error ? error.name : "UnknownError",
          });
          setFailed(true);
          setLoading(false);
        }
      }
    }

    void loadPdf();
    return () => {
      active = false;
      controller.abort();
      void task?.destroy().catch(() => {
        console.error("PDF preview cleanup failed.");
      });
    };
  }, [document.url, attempt]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!pdf || !canvas || width <= 0) return;
    const pdfDocument = pdf;
    const targetCanvas = canvas;
    let active = true;
    let renderTask: RenderTask | undefined;
    setLoading(true);
    setFailed(false);
    setTextFailed(false);
    setPageText("");

    async function renderPage() {
      try {
        const page = await pdfDocument.getPage(pageNumber);
        if (!active) return;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = width / baseViewport.width;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * pixelRatio });
        // Render into a separate canvas so cancelled resize/page tasks cannot share it.
        const renderedCanvas = window.document.createElement("canvas");
        renderedCanvas.width = Math.ceil(viewport.width);
        renderedCanvas.height = Math.ceil(viewport.height);
        renderTask = page.render({ canvas: renderedCanvas, viewport });
        await renderTask.promise;
        if (!active) return;
        const context = targetCanvas.getContext("2d");
        if (!context) throw new Error("PDF canvas is unavailable");
        targetCanvas.width = renderedCanvas.width;
        targetCanvas.height = renderedCanvas.height;
        context.drawImage(renderedCanvas, 0, 0);
        setLoading(false);
        try {
          const text = await page.getTextContent();
          if (!active) return;
          setPageText(
            text.items
              .flatMap((item) => ("str" in item ? [item.str] : []))
              .join(" "),
          );
        } catch {
          if (active) {
            console.error("PDF preview text extraction failed.");
            setTextFailed(true);
          }
        }
      } catch (error) {
        if (active) {
          console.error("PDF page rendering failed.", {
            type: error instanceof Error ? error.name : "UnknownError",
          });
          setFailed(true);
          setLoading(false);
        }
      }
    }

    void renderPage();
    return () => {
      active = false;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, width]);

  return (
    <div className="pdf-viewer">
      {pdf && (
        <div className="pdf-toolbar">
          <button
            type="button"
            className="secondary-button"
            disabled={pageNumber === 1}
            onClick={() => setPageNumber((current) => current - 1)}
          >
            {labels.previousPage}
          </button>
          <p aria-live="polite">
            {labels.page} {pageNumber} / {pdf.numPages}
          </p>
          <button
            type="button"
            className="secondary-button"
            disabled={pageNumber === pdf.numPages}
            onClick={() => setPageNumber((current) => current + 1)}
          >
            {labels.nextPage}
          </button>
        </div>
      )}
      {loading && <p role="status">{labels.pdfLoading}</p>}
      {failed && (
        <div className="meeting-error" role="alert">
          <p>{labels.pdfError}</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setAttempt((current) => current + 1)}
          >
            {labels.retryPreview}
          </button>
        </div>
      )}
      {textFailed && <p role="status">{labels.pdfNoText}</p>}
      <div className="pdf-page" ref={containerRef} aria-busy={loading}>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          hidden={loading || failed}
        />
        {!loading && !failed && (
          <p className="screen-reader-only">{pageText || labels.pdfNoText}</p>
        )}
      </div>
    </div>
  );
}
