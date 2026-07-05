import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Link as LinkIcon, Mail, PenLine } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api, documentDownloadUrl, documentFileUrl } from "../api/client";
import { PdfViewer } from "../components/pdf/PdfViewer";
import type { DocumentRecord } from "../lib/types";

export function DocumentDetailPage() {
  const { id = "" } = useParams();
  const qc = useQueryClient();
  const [signerEmail, setSignerEmail] = useState("");
  const [signerName, setSignerName] = useState("");
  const [url, setUrl] = useState("");
  const { data } = useQuery({ queryKey: ["document", id], queryFn: async () => (await api.get(`/documents/${id}`)).data.document as DocumentRecord });
  const tokenMutation = useMutation({
    mutationFn: async () => (await api.post(`/documents/${id}/tokens`, { signerEmail, signerName, expiresInHours: 168, oneTime: true, sendEmail: true })).data,
    onSuccess: (data) => setUrl(data.signingUrl)
  });
  const reminder = useMutation({ mutationFn: async () => api.post(`/documents/${id}/reminders`), onSuccess: () => qc.invalidateQueries({ queryKey: ["document", id] }) });

  if (!data) return <div className="text-sm text-slate-500">Loading document...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold">{data.name}</h1><p className="text-sm text-slate-500 capitalize">{data.status}</p></div>
        <div className="flex flex-wrap gap-2">
          <Link className="btn-secondary" to={`/documents/${id}/place`}><PenLine size={16} /> Place Fields</Link>
          {data.status === "signed" && <a className="btn-primary" href={documentDownloadUrl(id)}><Download size={16} /> Download</a>}
        </div>
      </div>
      {data.status === "pending" && (
        <section className="panel p-4">
          <h2 className="text-lg font-semibold">Send Signing Request</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]">
            <input className="input" placeholder="Signer name" value={signerName} onChange={(e) => setSignerName(e.target.value)} />
            <input className="input" placeholder="Signer email" value={signerEmail} onChange={(e) => setSignerEmail(e.target.value)} />
            <button className="btn-primary" onClick={() => tokenMutation.mutate()} disabled={!signerEmail}><LinkIcon size={16} /> Generate</button>
            <button className="btn-secondary" onClick={() => reminder.mutate()}><Mail size={16} /> Remind</button>
          </div>
          {url && <input className="input mt-3" readOnly value={url} />}
        </section>
      )}
      <PdfViewer file={documentFileUrl(id, data.status === "signed")} fields={data.signatureFields} />
    </div>
  );
}
