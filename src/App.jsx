import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";


import { Button, Icon, Logo, Modal } from "./components/ui";

import Login from "./pages/auth/Login";
import Registration from "./pages/auth/Registration";
import PublicVerification from "./pages/auth/PublicVerification";

import Dashboard from "./pages/student/Dashboard";
import Records from "./pages/student/Records";
import CredentialDetail from "./pages/student/CredentialDetail";
import Requests from "./pages/student/Requests";
import NewRequest from "./pages/student/NewRequest";
import Tracking from "./pages/student/Tracking";
import Share from "./pages/student/Share";
import Access from "./pages/student/Access";
import Rectification from "./pages/student/Rectification";
import Notifications from "./pages/student/Notifications";
import Profile from "./pages/student/Profile";

import InstitutionInbox from "./pages/portals/InstitutionInbox";
import BulkImport from "./pages/portals/BulkImport";
import InstitutionOther from "./pages/portals/InstitutionOther";
import Guardian from "./pages/portals/Guardian";

const PAGE_LABELS = {
  home: "Inicio",
  credentials: "Mi expediente",
  trajectory: "Mi expediente",
  results: "Mi expediente",
  detail: "Mi expediente",
  requests: "Mis solicitudes",
  "new-request": "Nueva solicitud",
  tracking: "Seguimiento de solicitud",
  share: "Compartir documentos",
  access: "Accesos compartidos",
  profile: "Mi perfil",
  notifications: "Notificaciones",
  rectification: "Rectificación",
  inbox: "Solicitudes",
  imports: "Importación masiva",
  guardian: "Mis representados",
  students: "Estudiantes",
  documents: "Documentos",
  reports: "Reportes",
};

function MainShell() {
  const {
    usuario,
    cargandoSesion,
    page,
    navigate,
    portal,
    toast,
    headerSearch,
    setHeaderSearch,
    setSubmittedSearch,
    publicParam,
    revoked,
    cerrarSesion,
    avisoInactividad,
    segundosRestantes,
    extenderSesion,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (cargandoSesion) {
    return (
      <div style={{ padding: "48px", textAlign: "center" }}>
        <Logo />
        <p style={{ marginTop: "12px" }}>Cargando tu expediente...</p>
      </div>
    );
  }

  if (page === "register") return <Registration />;

  if (page.startsWith("verify")) {
    const status =
      page === "verify-revoked" || revoked || publicParam === "revocado"
        ? "revoked"
        : publicParam === "alterado"
          ? "altered"
          : publicParam === "no-verificable"
            ? "unknown"
            : "valid";
    return <PublicVerification key={page} initialStatus={status} />;
  }

  if (!usuario || page === "login") return (
    <>
      <Login />
      {toast && (
        <div className="toast" role="status">
          <Icon name="check" size={16} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );


  let content;
  if (page === "home") content = <Dashboard />;
  else if (["credentials", "trajectory", "results"].includes(page)) content = <Records />;
  else if (page === "detail") content = <CredentialDetail />;
  else if (page === "requests") content = <Requests />;
  else if (page === "new-request") content = <NewRequest />;
  else if (page === "tracking") content = <Tracking />;
  else if (page === "share") content = <Share />;
  else if (page === "access") content = <Access />;
  else if (page === "rectification") content = <Rectification />;
  else if (page === "notifications") content = <Notifications />;
  else if (page === "profile") content = <Profile />;
  else if (page === "inbox") content = <InstitutionInbox />;
  else if (page === "imports") content = <BulkImport />;
  else if (page === "guardian") content = <Guardian />;
  else content = <InstitutionOther />;

  return (
    <div className={`app-shell portal-${portal}`}>
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="app-body">
        <header className="topbar">
          <div className="topbar-left-mobile">
            <button
              type="button"
              className="icon-button mobile-menu-btn"
              aria-label="Abrir menú de navegación"
              onClick={() => setMobileMenuOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <button type="button" className="mobile-brand" onClick={() => navigate("home")}>
              <Logo />
            </button>
          </div>

          <div className="desktop-breadcrumb">
            <span>
              {portal === "institution"
                ? "Portal institucional"
                : portal === "guardian"
                  ? "Portal del tutor"
                  : "Mi espacio"}
            </span>
            <Icon name="chevron" size={13} />
            <strong>{PAGE_LABELS[page] || page}</strong>
          </div>

          <div className="topbar-right">
            <form
              className="header-search"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmittedSearch(headerSearch);
                navigate(portal === "institution" ? "students" : "credentials");
              }}
            >
              <Icon name="search" size={17} />
              <input
                aria-label="Buscar en mi expediente"
                placeholder="Buscar en mi expediente"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
              />
              <span>⌘ K</span>
            </form>
            <span className="topbar-divider" />
            <button
              type="button"
              className={`icon-button notification-button ${page === "notifications" ? "is-active" : ""}`}
              aria-label="Ver notificaciones"
              onClick={() => navigate("notifications")}
            >
              <Icon name="bell" size={21} />
            </button>
          </div>
        </header>

        <main className="main-content">{content}</main>
      </div>

      {toast && (
        <div className="toast" role="status">
          <Icon name="check" size={16} />
          <span>{toast}</span>
        </div>
      )}
      {avisoInactividad && (
  <Modal title="¿Sigues ahí?" onClose={extenderSesion}>
    <p>
      Por tu seguridad, tu sesión se cerrará automáticamente en{" "}
      <strong>{segundosRestantes} segundos</strong> debido a inactividad.
    </p>
    <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
      <Button onClick={extenderSesion}>Continuar conectado</Button>
      <Button variant="ghost" onClick={() => cerrarSesion("manual")}>
        Cerrar sesión ahora
      </Button>
    </div>
  </Modal>
)}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}