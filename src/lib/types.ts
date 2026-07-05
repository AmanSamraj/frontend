export type DocumentStatus = "pending" | "signed" | "rejected";

export type User = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

export type SignatureField = {
  _id?: string;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
  page: number;
  label: string;
  required: boolean;
};

export type DocumentRecord = {
  _id: string;
  name: string;
  originalFileName: string;
  status: DocumentStatus;
  owner: string;
  signatureFields: SignatureField[];
  rejectionReason?: string;
  signedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type AuditLog = {
  _id: string;
  action: string;
  ipAddress: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
  userId?: { name: string; email: string };
};
