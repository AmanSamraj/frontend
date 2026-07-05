import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { api, documentFileUrl } from "../api/client";
import { PlacementCanvas } from "../components/signature/PlacementCanvas";
import type { DocumentRecord, SignatureField } from "../lib/types";

export function SignaturePlacementPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data } = useQuery({ queryKey: ["document", id], queryFn: async () => (await api.get(`/documents/${id}`)).data.document as DocumentRecord });

  async function save(fields: SignatureField[]) {
    await api.put(`/documents/${id}/fields`, { fields });
    navigate(`/documents/${id}`);
  }

  if (!data) return <div className="text-sm text-slate-500">Loading placement workspace...</div>;
  return (
    <div className="space-y-5">
      <div><h1 className="text-2xl font-bold">Signature Placement</h1><p className="text-sm text-slate-500">{data.name}</p></div>
      <PlacementCanvas file={documentFileUrl(id)} initialFields={data.signatureFields} onSave={save} />
    </div>
  );
}
