import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api, publicFileUrl } from "../api/client";
import { PdfViewer } from "../components/pdf/PdfViewer";
import { SignatureInput } from "../components/signature/SignatureInput";
import type { DocumentRecord } from "../lib/types";

export function PublicSignPage() {
  const { token = "" } = useParams();
  const [signerName, setSignerName] = useState("");
  const [signerEmail, setSignerEmail] = useState("");
  const [signature, setSignature] = useState<{ method: "draw" | "type" | "upload"; data: string }>({ method: "type", data: "" });
  const [reason, setReason] = useState("");
  const [done, setDone] = useState("");
  const { data } = useQuery({
    queryKey: ["public-sign", token],
    queryFn: async () => (await api.get(`/public/sign/${token}`)).data as { document: DocumentRecord; signer: { email: string; name?: string }; expiresAt: string }
  });
  useEffect(() => {
    if (data?.signer) {
      setSignerName(data.signer.name || "");
      setSignerEmail(data.signer.email || "");
    }
  }, [data]);
  const submit = useMutation({
    mutationFn: async () => api.post(`/public/sign/${token}/submit`, { signerName, signerEmail, method: signature.method, signatureData: signature.data }),
    onSuccess: () => setDone("signed")
  });
  const reject = useMutation({ mutationFn: async () => api.post(`/public/sign/${token}/reject`, { reason }), onSuccess: () => setDone("rejected") });

  if (done) return <main className="grid min-h-screen place-items-center bg-paper p-4 dark:bg-slate-950"><section className="panel max-w-md p-6 text-center"><CheckCircle2 className="mx-auto text-mint" size={42} /><h1 className="mt-4 text-2xl font-bold">Request {done}</h1></section></main>;
  if (!data) return <main className="grid min-h-screen place-items-center text-sm text-slate-500">Loading signing request...</main>;

  return (
    <main className="min-h-screen bg-paper p-4 dark:bg-slate-950 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="text-2xl font-bold">{data.document.name}</h1><p className="text-sm text-slate-500">Expires {new Date(data.expiresAt).toLocaleString()}</p></div>
        </header>
        <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
          <PdfViewer file={publicFileUrl(token)} fields={data.document.signatureFields} />
          <section className="space-y-4">
            <div className="panel p-4">
              <h2 className="text-lg font-semibold">Signer Details</h2>
              <div className="mt-4 space-y-3">
                <input className="input" placeholder="Full name" value={signerName} onChange={(e) => setSignerName(e.target.value)} />
                <input className="input" placeholder="Email" value={signerEmail} onChange={(e) => setSignerEmail(e.target.value)} />
              </div>
            </div>
            <SignatureInput onChange={setSignature} />
            <div className="panel p-4">
              <textarea className="input min-h-24" placeholder="Rejection reason" value={reason} onChange={(e) => setReason(e.target.value)} />
              <div className="mt-3 flex gap-2">
                <button className="btn-primary flex-1" onClick={() => submit.mutate()} disabled={!signature.data}><CheckCircle2 size={16} /> Submit Signature</button>
                <button className="btn-secondary" onClick={() => reject.mutate()} disabled={reason.length < 3}><XCircle size={16} /> Reject</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
