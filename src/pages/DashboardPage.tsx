import { useQuery } from "@tanstack/react-query";
import { Calendar, CheckCircle2, Clock, FileText, Search, XCircle } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import type { DocumentRecord } from "../lib/types";

export function DashboardPage() {
  const [params, setParams] = useSearchParams({ page: "1", sort: "newest" });
  const query = useQuery({
    queryKey: ["documents", params.toString()],
    queryFn: async () => (await api.get(`/documents?${params.toString()}`)).data as { documents: DocumentRecord[]; stats: Record<string, number>; pagination: { total: number; page: number; limit: number } }
  });
  const data = query.data;

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    next.set("page", "1");
    setParams(next);
  }

  const statCards = [
    ["Total Documents", data?.stats.total || 0, FileText],
    ["Pending Documents", data?.stats.pending || 0, Clock],
    ["Signed Documents", data?.stats.signed || 0, CheckCircle2],
    ["Rejected Documents", data?.stats.rejected || 0, XCircle]
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Dashboard</h1><p className="text-sm text-slate-500">Manage every signing request from one workspace.</p></div>
        <Link className="btn-primary" to="/upload">Upload PDF</Link>
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        {statCards.map(([label, value, Icon]) => <div key={label} className="panel p-4"><Icon className="text-brand" size={22} /><p className="mt-3 text-2xl font-bold">{value}</p><p className="text-sm text-slate-500">{label}</p></div>)}
      </section>
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4 dark:border-slate-800">
          <div className="relative min-w-64 flex-1"><Search className="absolute left-3 top-2.5 text-slate-400" size={16} /><input className="input pl-9" placeholder="Search documents" onChange={(e) => update("q", e.target.value)} /></div>
          <select className="input w-40" value={params.get("status") || ""} onChange={(e) => update("status", e.target.value)}><option value="">All status</option><option value="pending">Pending</option><option value="signed">Signed</option><option value="rejected">Rejected</option></select>
          <select className="input w-36" value={params.get("sort") || "newest"} onChange={(e) => update("sort", e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option></select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950"><tr><th className="px-4 py-3">Document</th><th>Status</th><th>Uploaded</th><th></th></tr></thead>
            <tbody>
              {data?.documents.map((doc) => (
                <tr key={doc._id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 font-medium">{doc.name}</td>
                  <td><span className="rounded-full bg-slate-100 px-2 py-1 text-xs capitalize dark:bg-slate-800">{doc.status}</span></td>
                  <td><span className="inline-flex items-center gap-1 text-slate-500"><Calendar size={14} /> {new Date(doc.createdAt).toLocaleDateString()}</span></td>
                  <td className="px-4 text-right"><Link className="font-semibold text-brand" to={`/documents/${doc._id}`}>Open</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
