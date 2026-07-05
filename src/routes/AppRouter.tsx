import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { AuditPage } from "../pages/AuditPage";
import { DashboardPage } from "../pages/DashboardPage";
import { DocumentDetailPage } from "../pages/DocumentDetailPage";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ProfilePage } from "../pages/ProfilePage";
import { PublicSignPage } from "../pages/PublicSignPage";
import { RegisterPage } from "../pages/RegisterPage";
import { SettingsPage } from "../pages/SettingsPage";
import { SignaturePlacementPage } from "../pages/SignaturePlacementPage";
import { UploadPage } from "../pages/UploadPage";
import { ProtectedRoute } from "./ProtectedRoute";

const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/sign/:token", element: <PublicSignPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "/upload", element: <UploadPage /> },
          { path: "/documents/:id", element: <DocumentDetailPage /> },
          { path: "/documents/:id/place", element: <SignaturePlacementPage /> },
          { path: "/documents/:id/audit", element: <AuditPage /> },
          { path: "/audit", element: <AuditPage /> },
          { path: "/profile", element: <ProfilePage /> },
          { path: "/settings", element: <SettingsPage /> }
        ]
      }
    ]
  },
  { path: "*", element: <NotFoundPage /> }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
