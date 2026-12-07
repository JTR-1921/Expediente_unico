import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { obtenerUsuarioPorId } from "../services/usuariosService";

const AppContext = createContext(null);

const TIEMPO_INACTIVIDAD_MS = 15 * 60 * 1000; // 15 minutos
const TIEMPO_AVISO_MS = 60 * 1000; // Aviso 60 segundos antes de cerrar
const KEY_USUARIO = "expediente_usuario_id";
const KEY_ACTIVIDAD = "expediente_ultima_actividad";
const KEY_PAGE = "expediente_pagina_actual";
const KEY_PORTAL = "expediente_portal_actual";
const KEY_SOLICITUD = "expediente_solicitud_activa";
const KEY_CREDENCIAL = "expediente_credencial_activa";

function leerSessionJSON(key) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const params = new URLSearchParams(window.location.search);
  const publicParam = params.get("verificar");

  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [page, setPage] = useState(publicParam ? "verify" : "login");
  const [portal, setPortal] = useState(() => sessionStorage.getItem(KEY_PORTAL) || "student");
  const [toast, setToast] = useState("");
  const [headerSearch, setHeaderSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [solicitudActiva, setSolicitudActivaState] = useState(() => leerSessionJSON(KEY_SOLICITUD));
  const [credencialActiva, setCredencialActivaState] = useState(() => leerSessionJSON(KEY_CREDENCIAL));
  const [revoked, setRevoked] = useState(false);
  const [share, setShare] = useState([]);

  // Estados para el cierre automático por inactividad
  const [avisoInactividad, setAvisoInactividad] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(60);
  const ultimaEscrituraRef = useRef(0);

  const setSolicitudActiva = useCallback((solicitud) => {
    setSolicitudActivaState(solicitud);
    if (solicitud) sessionStorage.setItem(KEY_SOLICITUD, JSON.stringify(solicitud));
    else sessionStorage.removeItem(KEY_SOLICITUD);
  }, []);

  const setCredencialActiva = useCallback((credencial) => {
    setCredencialActivaState(credencial);
    if (credencial) sessionStorage.setItem(KEY_CREDENCIAL, JSON.stringify(credencial));
    else sessionStorage.removeItem(KEY_CREDENCIAL);
  }, []);

  const notify = useCallback((mensaje) => {
    setToast(mensaje);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Guardar pantalla y portal actuales mientras haya sesión activa
  useEffect(() => {
    if (usuario && page && !["login", "register"].includes(page)) {
      sessionStorage.setItem(KEY_PAGE, page);
    }
  }, [usuario, page]);

  useEffect(() => {
    if (usuario && portal) {
      sessionStorage.setItem(KEY_PORTAL, portal);
    }
  }, [usuario, portal]);

  const cerrarSesion = useCallback(
    (motivo = "manual") => {
      localStorage.removeItem(KEY_USUARIO);
      localStorage.removeItem(KEY_ACTIVIDAD);
      sessionStorage.removeItem(KEY_PAGE);
      sessionStorage.removeItem(KEY_PORTAL);
      sessionStorage.removeItem(KEY_SOLICITUD);
      sessionStorage.removeItem(KEY_CREDENCIAL);

      setUsuario(null);
      setAvisoInactividad(false);
      setSolicitudActivaState(null);
      setCredencialActivaState(null);
      setPortal("student");
      setPage("login");

      if (motivo === "inactividad") {
        notify("Tu sesión se cerró automáticamente por inactividad.");
      }
    },
    [notify]
  );

  // Restaurar sesión manteniendo la última pantalla visitada
  useEffect(() => {
    const idGuardado = localStorage.getItem(KEY_USUARIO);
    const ultimaActividad = Number(localStorage.getItem(KEY_ACTIVIDAD) || 0);

    if (!idGuardado) {
      setCargandoSesion(false);
      return;
    }

    if (ultimaActividad && Date.now() - ultimaActividad > TIEMPO_INACTIVIDAD_MS) {
      localStorage.removeItem(KEY_USUARIO);
      localStorage.removeItem(KEY_ACTIVIDAD);
      sessionStorage.removeItem(KEY_PAGE);
      sessionStorage.removeItem(KEY_PORTAL);
      setCargandoSesion(false);
      notify("Tu sesión anterior expiró por inactividad.");
      return;
    }

    obtenerUsuarioPorId(idGuardado)
      .then((data) => {
        localStorage.setItem(KEY_ACTIVIDAD, String(Date.now()));
        setUsuario(data);

        if (!publicParam) {
          const paginaGuardada = sessionStorage.getItem(KEY_PAGE);
          const paginasPublicas = ["login", "register", "verify", "verify-revoked"];
          setPage(
            paginaGuardada && !paginasPublicas.includes(paginaGuardada)
              ? paginaGuardada
              : "home"
          );
        }
      })
      .catch(() => {
        localStorage.removeItem(KEY_USUARIO);
        localStorage.removeItem(KEY_ACTIVIDAD);
      })
      .finally(() => setCargandoSesion(false));
  }, [notify, publicParam]);

  const extenderSesion = useCallback(() => {
    const ahora = Date.now();
    ultimaEscrituraRef.current = ahora;
    localStorage.setItem(KEY_ACTIVIDAD, String(ahora));
    setAvisoInactividad(false);
    setSegundosRestantes(Math.ceil(TIEMPO_AVISO_MS / 1000));
  }, []);

  // Monitorear actividad del usuario y controlar expiración
  useEffect(() => {
    if (!usuario) return;

    const ahoraInicial = Date.now();
    if (!localStorage.getItem(KEY_ACTIVIDAD)) {
      localStorage.setItem(KEY_ACTIVIDAD, String(ahoraInicial));
    }

    const registrarActividad = () => {
      if (avisoInactividad) return;

      const ahora = Date.now();
      if (ahora - ultimaEscrituraRef.current > 5000) {
        ultimaEscrituraRef.current = ahora;
        localStorage.setItem(KEY_ACTIVIDAD, String(ahora));
      }
    };

    const eventos = ["mousedown", "keydown", "touchstart", "scroll"];
    eventos.forEach((ev) => window.addEventListener(ev, registrarActividad, { passive: true }));

    const manejarStorage = (e) => {
      if (e.key === KEY_USUARIO && !e.newValue) {
        setUsuario(null);
        setAvisoInactividad(false);
        setPage("login");
      }
    };
    window.addEventListener("storage", manejarStorage);

    const intervalo = setInterval(() => {
      const ultima = Number(localStorage.getItem(KEY_ACTIVIDAD) || Date.now());
      const transcurrido = Date.now() - ultima;
      const restante = TIEMPO_INACTIVIDAD_MS - transcurrido;

      if (restante <= 0) {
        cerrarSesion("inactividad");
      } else if (restante <= TIEMPO_AVISO_MS) {
        setAvisoInactividad(true);
        setSegundosRestantes(Math.ceil(restante / 1000));
      } else {
        setAvisoInactividad(false);
      }
    }, 1000);

    return () => {
      eventos.forEach((ev) => window.removeEventListener(ev, registrarActividad));
      window.removeEventListener("storage", manejarStorage);
      clearInterval(intervalo);
    };
  }, [usuario, avisoInactividad, cerrarSesion]);

  const navigate = useCallback((destino) => {
    setPage(destino);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const changePortal = useCallback(
    (nuevoPortal) => {
      setPortal(nuevoPortal);
      if (nuevoPortal === "institution") navigate("inbox");
      else if (nuevoPortal === "guardian") navigate("guardian");
      else navigate("home");
    },
    [navigate]
  );

  return (
    <AppContext.Provider
      value={{
        usuario,
        setUsuario,
        cargandoSesion,
        page,
        setPage,
        navigate,
        portal,
        changePortal,
        toast,
        notify,
        headerSearch,
        setHeaderSearch,
        submittedSearch,
        setSubmittedSearch,
        solicitudActiva,
        setSolicitudActiva,
        credencialActiva,
        setCredencialActiva,
        publicParam,
        revoked,
        setRevoked,
        share,
        setShare,
        cerrarSesion,
        avisoInactividad,
        segundosRestantes,
        extenderSesion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}