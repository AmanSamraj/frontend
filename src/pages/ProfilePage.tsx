import { useAuth } from "../hooks/useAuth";

export function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div><h1 className="text-2xl font-bold">Profile</h1><p className="text-sm text-slate-500">Account information used for ownership and audit logs.</p></div>
      <section className="panel grid gap-4 p-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">Name<input className="input mt-1" readOnly value={user?.name || ""} /></label>
        <label className="block text-sm font-medium">Email<input className="input mt-1" readOnly value={user?.email || ""} /></label>
        <label className="block text-sm font-medium">Role<input className="input mt-1 capitalize" readOnly value={user?.role || ""} /></label>
      </section>
    </div>
  );
}
