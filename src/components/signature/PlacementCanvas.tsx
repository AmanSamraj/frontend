import { DndContext, useDraggable, type DragEndEvent } from "@dnd-kit/core";
import { Grip, Save } from "lucide-react";
import { useState } from "react";
import { PdfViewer } from "../pdf/PdfViewer";
import type { SignatureField } from "../../lib/types";

function DraggableField() {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: "signature-field" });
  return (
    <button
      ref={setNodeRef}
      style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }}
      className="btn-primary cursor-grab"
      {...listeners}
      {...attributes}
      type="button"
    >
      <Grip size={16} /> Signature Field
    </button>
  );
}

export function PlacementCanvas({ file, initialFields, onSave }: { file: string; initialFields: SignatureField[]; onSave: (fields: SignatureField[]) => Promise<void> }) {
  const [fields, setFields] = useState<SignatureField[]>(initialFields);
  const [pageBox, setPageBox] = useState<DOMRect | null>(null);

  function handleDragEnd(event: DragEndEvent) {
    if (!pageBox || !event.activatorEvent) return;
    const pointer = event.activatorEvent as PointerEvent;
    const xPercent = Math.min(92, Math.max(0, ((pointer.clientX + event.delta.x - pageBox.left) / pageBox.width) * 100));
    const yPercent = Math.min(92, Math.max(0, ((pointer.clientY + event.delta.y - pageBox.top) / pageBox.height) * 100));
    setFields((existing) => [...existing, { xPercent, yPercent, widthPercent: 24, heightPercent: 9, page: 1, label: "Signature", required: true }]);
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid gap-5 xl:grid-cols-[280px_1fr]">
        <section className="panel h-fit p-4">
          <h2 className="text-lg font-semibold">Fields</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Drag the field onto the visible PDF page.</p>
          <div className="mt-4"><DraggableField /></div>
          <button className="btn-secondary mt-4 w-full" type="button" onClick={() => setFields([])}>Clear Fields</button>
          <button className="btn-primary mt-3 w-full" type="button" onClick={() => onSave(fields)}><Save size={16} /> Save Coordinates</button>
        </section>
        <PdfViewer file={file} fields={fields} onPageBox={setPageBox} />
      </div>
    </DndContext>
  );
}
