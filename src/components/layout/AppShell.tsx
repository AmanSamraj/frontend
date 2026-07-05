import { FileSignature, Home, LogOut, Moon, Settings, ShieldCheck, Sun, Upload, User } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";

const nav = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/audit", label: "Audit", icon: ShieldCheck },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function AppShell() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-slate-950 dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-900 lg:block">
        <div className="flex items-center gap-3 px-2 text-lg font-bold">
          <span className="grid size-9 place-items-center rounded-md bg-brand text-white"><FileSignature size={20} /></span>
          SignFlow
        </div>
        <nav className="mt-8 space-y-1">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${isActive ? "bg-blue-50 text-brand dark:bg-blue-950/40" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
              <item.icon size={18} /> {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-mint">Document Signature Platform</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary px-3" onClick={() => setDark((value) => !value)} aria-label="Toggle dark mode">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="btn-secondary px-3" onClick={logout} aria-label="Log out"><LogOut size={17} /></button>
          </div>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
