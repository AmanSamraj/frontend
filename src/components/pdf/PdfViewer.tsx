import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import type { SignatureField } from "../../lib/types";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

type Props = {
  file: string;
  fields?: SignatureField[];
  onPageBox?: (box: DOMRect) => void;
};

export function PdfViewer({ file, fields = [], onPageBox }: Props) {
  const [numPages, setNumPages] = useState(1);
  const [page, setPage] = useState(1);
  const [scale, setScale] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <button className="btn-secondary px-3" onClick={() => setPage((p) => Math.max(1, p - 1))}><ChevronLeft size={16} /></button>
          <span className="text-sm font-medium">Page {page} of {numPages}</span>
          <button className="btn-secondary px-3" onClick={() => setPage((p) => Math.min(numPages, p + 1))}><ChevronRight size={16} /></button>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary px-3" onClick={() => setScale((s) => Math.max(0.7, s - 0.1))}><ZoomOut size={16} /></button>
          <span className="w-14 text-center text-sm">{Math.round(scale * 100)}%</span>
          <button className="btn-secondary px-3" onClick={() => setScale((s) => Math.min(1.8, s + 0.1))}><ZoomIn size={16} /></button>
        </div>
      </div>
      <div className="overflow-auto rounded-lg bg-slate-100 p-4 dark:bg-slate-950">
        <Document file={file} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
          <div className="relative mx-auto w-fit" ref={(node) => { if (node) onPageBox?.(node.getBoundingClientRect()); }}>
            <Page pageNumber={page} scale={scale} renderTextLayer={false} renderAnnotationLayer={false} />
            {fields.filter((field) => field.page === page).map((field, index) => (
              <div
                key={field._id || index}
                className="absolute rounded-md border-2 border-brand bg-blue-500/10 px-2 py-1 text-xs font-semibold text-brand"
                style={{ left: `${field.xPercent}%`, top: `${field.yPercent}%`, width: `${field.widthPercent}%`, height: `${field.heightPercent}%` }}
              >
                {field.label}
              </div>
            ))}
          </div>
        </Document>
      </div>
    </div>
  );
}
