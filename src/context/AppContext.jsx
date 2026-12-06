import { createContext, useContext, useEffect, useState } from "react";
import { obtenerUsuarioPorId } from "../services/usuariosService";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const publicParam = new URLSearchParams(window.location.search).get("verificar");

  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [page, setPage] = useState(publicParam ? "verify" : "register");
  const [portal, setPortal] = useState("student");
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Estados compartidos entre vistas
  const [credentialIndex, setCredentialIndex] = useState(0);
  const [solicitudActiva, setSolicitudActiva] = useState(null);
  const [shares, setShares] = useState([]);
  const [revoked, setRevoked] = useState(false);
  const [headerSearch, setHeaderSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  // Restaura la sesión si existe un usuario guardado en localStorage
  useEffect(() => {
    const idGuardado = localStorage.getItem("expediente_usuario_id");
    if (!idGuardado) {
      setCargandoSesion(false);
      return;
    }

    obtenerUsuarioPorId(idGuardado)
      .then((datos) => {
        setUsuario(datos);
        if (!publicParam) setPage("home");
      })
      .catch(() => {
        localStorage.removeItem("expediente_usuario_id");
      })
      .finally(() => {
        setCargandoSesion(false);
      });
  }, [publicParam]);

  // Cierra automáticamente los avisos toast tras 4.5 segundos
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const changePortal = (nextPortal) => {
    setPortal(nextPortal);
    navigate(
      nextPortal === "institution"
        ? "inbox"
        : nextPortal === "guardian"
          ? "guardian"
          : "home"
    );
  };

  const notify = (mensaje) => setToast(mensaje);

  const cerrarSesion = () => {
    localStorage.removeItem("expediente_usuario_id");
    setUsuario(null);
    setPage("register");
  };

  return (
    <AppContext.Provider
      value={{
        usuario,
        setUsuario,
        cargandoSesion,
        page,
        navigate,
        portal,
        changePortal,
        toast,
        notify,
        mobileMenu,
        setMobileMenu,
        cerrarSesion,
        credentialIndex,
        setCredentialIndex,
        solicitudActiva,
        setSolicitudActiva,
        shares,
        setShares,
        revoked,
        setRevoked,
        headerSearch,
        setHeaderSearch,
        submittedSearch,
        setSubmittedSearch,
        publicParam,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp debe usarse dentro de <AppProvider>");
  return ctx;
}