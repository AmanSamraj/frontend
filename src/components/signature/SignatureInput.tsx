import { Eraser, Image, PenLine, Type } from "lucide-react";
import { useRef, useState } from "react";

type Method = "draw" | "type" | "upload";

export function SignatureInput({ onChange }: { onChange: (value: { method: Method; data: string }) => void }) {
  const [method, setMethod] = useState<Method>("type");
  const [typed, setTyped] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  function setMethodValue(value: Method) {
    setMethod(value);
    onChange({ method: value, data: value === "type" ? typed : "" });
  }

  function draw(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas || !drawing.current) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d")!;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#111827";
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    onChange({ method: "draw", data: canvas.toDataURL("image/png") });
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext("2d")!.clearRect(0, 0, canvas.width, canvas.height);
    onChange({ method: "draw", data: "" });
  }

  return (
    <div className="panel p-4">
      <div className="mb-4 flex flex-wrap gap-2">
        <button className={method === "type" ? "btn-primary" : "btn-secondary"} onClick={() => setMethodValue("type")} type="button"><Type size={16} /> Type</button>
        <button className={method === "draw" ? "btn-primary" : "btn-secondary"} onClick={() => setMethodValue("draw")} type="button"><PenLine size={16} /> Draw</button>
        <button className={method === "upload" ? "btn-primary" : "btn-secondary"} onClick={() => setMethodValue("upload")} type="button"><Image size={16} /> Upload</button>
      </div>
      {method === "type" && (
        <input className="input font-serif text-2xl italic" value={typed} placeholder="Type your signature" onChange={(e) => { setTyped(e.target.value); onChange({ method, data: e.target.value }); }} />
      )}
      {method === "draw" && (
        <div className="space-y-2">
          <canvas
            ref={canvasRef}
            width={700}
            height={180}
            className="h-44 w-full touch-none rounded-md border border-slate-300 bg-white"
            onPointerDown={(e) => { drawing.current = true; e.currentTarget.getContext("2d")!.beginPath(); }}
            onPointerMove={draw}
            onPointerUp={() => { drawing.current = false; }}
          />
          <button type="button" className="btn-secondary" onClick={clearCanvas}><Eraser size={16} /> Clear</button>
        </div>
      )}
      {method === "upload" && (
        <input
          className="input"
          type="file"
          accept="image/png,image/jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => onChange({ method, data: String(reader.result) });
            reader.readAsDataURL(file);
          }}
        />
      )}
    </div>
  );
}
