import { useQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";
import type { AuditLog } from "../lib/types";

export function AuditPage() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["audit", id],
    queryFn: async () => {
      if (!id) {
        const docs = await api.get("/documents?limit=1");
        const first = docs.data.documents[0]?._id;
        return first ? (await api.get(`/documents/${first}/audit`)).data.logs as AuditLog[] : [];
      }
      return (await api.get(`/documents/${id}/audit`)).data.logs as AuditLog[];
    }
  });

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Audit Timeline</h1><p className="text-sm text-slate-500">Immutable activity history for document events.</p></div>
      <section className="panel divide-y divide-slate-100 dark:divide-slate-800">
        {(data || []).map((log) => (
          <div key={log._id} className="flex gap-4 p-4">
            <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-brand dark:bg-blue-950/40"><ShieldCheck size={16} /></span>
            <div><p className="font-semibold capitalize">{log.action.replace("_", " ")}</p><p className="text-sm text-slate-500">{new Date(log.timestamp).toLocaleString()} from {log.ipAddress}</p></div>
          </div>
        ))}
        {data?.length === 0 && <p className="p-4 text-sm text-slate-500">No audit entries yet.</p>}
      </section>
    </div>
  );
}
