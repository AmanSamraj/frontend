import { Bell, Lock, Mail } from "lucide-react";

export function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div><h1 className="text-2xl font-bold">Settings</h1><p className="text-sm text-slate-500">Workspace controls prepared for production configuration.</p></div>
      <section className="panel divide-y divide-slate-100 dark:divide-slate-800">
        {[["Security", "JWT refresh rotation, upload limits, and rate limiting are enforced by the API.", Lock], ["Email", "SMTP-backed request, reminder, and completion emails are available.", Mail], ["Notifications", "Completion and reminder workflows are enabled for signing requests.", Bell]].map(([title, text, Icon]) => (
          <div className="flex gap-4 p-5" key={String(title)}><span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-brand dark:bg-blue-950/40"><Icon size={18} /></span><div><p className="font-semibold">{String(title)}</p><p className="text-sm text-slate-500">{String(text)}</p></div></div>
        ))}
      </section>
    </div>
  );
}
