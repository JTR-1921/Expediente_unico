

export function obtenerIniciales(nombre) {
  if (!nombre) return "US";
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function primerNombre(nombre) {
  if (!nombre) return "bienvenido";
  return nombre.trim().split(/\s+/)[0];
}

export function formatearFecha(fechaIso, incluirHora = true) {
  if (!fechaIso) return "sin fecha";
  const fechaTexto = fecha.toLocaleDateString("es-DO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  if (!incluirHora) return fechaTexto;
  const horaTexto = fecha.toLocaleTimeString("es-DO", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true, 
  });
  return `${fechaTexto} ${horaTexto}`;
}

export const NAV_ESTUDIANTE = [
  { id: "home", label: "Inicio", icon: "home" },
  { id: "credentials", label: "Mi expediente", icon: "wallet" },
  { id: "requests", label: "Mis solicitudes", icon: "file" },
  { id: "share", label: "Compartir", icon: "share" },
  { id: "profile", label: "Mi perfil", icon: "user" },
];

export const NAV_INSTITUCION = [
  { id: "students", label: "Estudiantes", icon: "users" },
  { id: "inbox", label: "Solicitudes", icon: "file" },
  { id: "documents", label: "Documentos", icon: "folder" },
  { id: "imports", label: "Importaciones", icon: "upload" },
  { id: "reports", label: "Reportes", icon: "chart" },
];

export const NAV_TUTOR = [
  { id: "guardian", label: "Mis representados", icon: "users" },
  { id: "notifications", label: "Notificaciones", icon: "bell" },
  { id: "profile", label: "Mi perfil", icon: "user" },
];