import { createContext, useContext, useEffect, useState } from "react";
import {
  INSTITUCIONES_BASE,
  obtenerInstituciones,
} from "../services/usuariosService";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try {
      const guardado = sessionStorage.getItem("usuario");
      return guardado ? JSON.parse(guardado) : null;
    } catch {
      return null;
    }
  });

  const [portal, setPortal] = useState(() => {
    return sessionStorage.getItem("portal") || "student";
  });

  const [page, setPage] = useState(() => {
    return sessionStorage.getItem("page") || "dashboard";
  });

  const [instituciones, setInstituciones] = useState(INSTITUCIONES_BASE);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [solicitudActiva, setSolicitudActiva] = useState(null);
  const [credencialActiva, setCredencialActiva] = useState(null);
  const [share, setShare] = useState([]);
  const [revoked, setRevoked] = useState([]);
  const [toast, setToast] = useState(null);

  const recargarInstituciones = async () => {
    const lista = await obtenerInstituciones();
    setInstituciones(lista);
  };

  useEffect(() => {
    recargarInstituciones();
  }, []);

  useEffect(() => {
    if (usuario) {
      sessionStorage.setItem("usuario", JSON.stringify(usuario));
    } else {
      sessionStorage.removeItem("usuario");
    }
  }, [usuario]);

  useEffect(() => {
    sessionStorage.setItem("portal", portal);
  }, [portal]);

  useEffect(() => {
    sessionStorage.setItem("page", page);
  }, [page]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3500);
  };

  const navigate = (nextPage, nextPortal = null) => {
    if (nextPortal) {
      setPortal(nextPortal);
    }
    setPage(nextPage);
    setSidebarOpen(false);
  };

  const switchPortal = (nuevoPortal) => {
    const destino = nuevoPortal === "institution" ? "institution" : "student";
    const paginaDefault = destino === "institution" ? "students" : "dashboard";
    setPortal(destino);
    setPage(paginaDefault);
    setSidebarOpen(false);
  };

  const submitSearch = (valor = search) => {
    setSubmittedSearch(valor);
    if (portal === "student") {
      navigate("credentials");
    }
  };

  const iniciarSesion = (datosUsuario) => {
    const portalDestino =
      datosUsuario.rol === "institution" ? "institution" : "student";
    const paginaInicial =
      portalDestino === "institution" ? "students" : "dashboard";

    const usuarioNormalizado = {
      ...datosUsuario,
      rol: portalDestino,
    };

    setUsuario(usuarioNormalizado);
    setPortal(portalDestino);
    setPage(paginaInicial);

    sessionStorage.setItem("usuario", JSON.stringify(usuarioNormalizado));
    sessionStorage.setItem("portal", portalDestino);
    sessionStorage.setItem("page", paginaInicial);

    recargarInstituciones();
  };

  const cerrarSesion = () => {
    setUsuario(null);
    setPortal("student");
    setPage("dashboard");
    setSolicitudActiva(null);
    setCredencialActiva(null);
    sessionStorage.removeItem("usuario");
    sessionStorage.removeItem("portal");
    sessionStorage.removeItem("page");
  };

  return (
    <AppContext.Provider
      value={{
        usuario,
        setUsuario,
        portal,
        setPortal,
        switchPortal,
        page,
        setPage,
        navigate,
        instituciones,
        recargarInstituciones,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar: () => setSidebarOpen((v) => !v),
        closeSidebar: () => setSidebarOpen(false),
        search,
        setSearch,
        submittedSearch,
        setSubmittedSearch,
        submitSearch,
        solicitudActiva,
        setSolicitudActiva,
        credencialActiva,
        setCredencialActiva,
        share,
        setShare,
        shares: share,
        setShares: setShare,
        revoked,
        setRevoked,
        toast,
        notify,
        iniciarSesion,
        cerrarSesion,
        logout: cerrarSesion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp debe usarse dentro de AppProvider");
  }
  return ctx;
}