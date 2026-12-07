export function formatearFecha(fechaISO, incluirHora = true) {
  if (!fechaISO) return "Sin fecha";

  const fecha = new Date(fechaISO);
  if (Number.isNaN(fecha.getTime())) return String(fechaISO);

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

  return `${fechaTexto} · ${horaTexto}`;
}