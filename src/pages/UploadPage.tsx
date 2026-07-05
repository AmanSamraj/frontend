import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit() {
    if (!file) return setError("Choose a PDF first");
    if (file.type !== "application/pdf") return setError("Only PDF files are accepted");
    const form = new FormData();
    form.append("file", file);
    if (name) form.append("name", name);
    setLoading(true);
    try {
      const { data } = await api.post("/documents", form, { headers: { "Content-Type": "multipart/form-data" } });
      navigate(`/documents/${data.document._id}/place`);
    } catch {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div><h1 className="text-2xl font-bold">Upload Document</h1><p className="text-sm text-slate-500">PDF files up to the configured server limit are accepted.</p></div>
      <section className="panel p-6">
        <label className="block text-sm font-medium">Document name<input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="mt-5 grid cursor-pointer place-items-center rounded-lg border-2 border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <UploadCloud className="text-brand" size={36} />
          <span className="mt-3 text-sm font-semibold">{file?.name || "Select PDF"}</span>
          <input className="sr-only" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <button className="btn-primary mt-5" disabled={loading} onClick={submit}>Upload and Place Fields</button>
      </section>
    </div>
  );
}
