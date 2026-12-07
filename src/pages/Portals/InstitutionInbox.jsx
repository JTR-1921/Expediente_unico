import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  actualizarEstadoSolicitud,
  emitirConConstancia,
  obtenerSolicitudes,
} from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import {
  Badge,
  Button,
  Icon,
  Info,
  Modal,
  PageTitle,
  StatusBadge,
} from "../../components/ui";

const FILTROS_ESTADO = [
  "Todas",
  "Recibidas",
  "En revisión",
  "En emisión",
  "Disponibles",
  "Canceladas",
];

function obtenerSiguientePaso(estadoActual) {
  if (estadoActual === "Recibida" || estadoActual === "Pendiente") {
    return {
      siguienteEstado: "En revisión",
      etiquetaBoton: "Iniciar revisión",
      mensajeExito: "Solicitud pasada a revisión académica.",
    };
  }
  if (estadoActual === "En revisión") {
    return {
      siguienteEstado: "En emisión",
      etiquetaBoton: "Aprobar para emisión",
      mensajeExito: "Requisitos validados. Solicitud lista para emisión y firma.",
    };
  }
  if (estadoActual === "En emisión") {
    return {
      siguienteEstado: "Disponible",
      etiquetaBoton: "Subir y emitir",
      esEmisionFinal: true,
    };
  }
  return null;
}

export default function InstitutionInbox() {
  const { notify } = useApp();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [procesandoId, setProcesandoId] = useState(null);

  // Modal de subida y emisión final
  const [solicitudAprobando, setSolicitudAprobando] = useState(null);
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  // Modal de cancelación institucional
  const [solicitudCancelando, setSolicitudCancelando] = useState(null);
  const [motivoCancelacion, setMotivoCancelacion] = useState("");

  const cargarSolicitudes = () => {
    setCargando(true);
    obtenerSolicitudes()
      .then((datos) => setSolicitudes(datos || []))
      .catch((err) => console.error("Error cargando bandeja:", err.message))
      .finally(() => setCargando(false));
  };

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const solicitudesFiltradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return solicitudes.filter((s) => {
      const coincideEstado =
        filtroEstado === "Todas" ||
        (filtroEstado === "Recibidas" &&
          (s.estado === "Recibida" || s.estado === "Pendiente")) ||
        (filtroEstado === "En revisión" && s.estado === "En revisión") ||
        (filtroEstado === "En emisión" && s.estado === "En emisión") ||
        (filtroEstado === "Disponibles" && s.estado === "Disponible") ||
        (filtroEstado === "Canceladas" && s.estado === "Cancelada");

      const coincideTexto =
        !q ||
        (s.referencia || "").toLowerCase().includes(q) ||
        (s.solicitante || "").toLowerCase().includes(q) ||
        (s.servicio || "").toLowerCase().includes(q) ||
        (s.programa || "").toLowerCase().includes(q);

      return coincideEstado && coincideTexto;
    });
  }, [solicitudes, filtroEstado, busqueda]);

  const avanzarEtapa = async (solicitud) => {
    const paso = obtenerSiguientePaso(solicitud.estado);
    if (!paso) return;

    if (paso.esEmisionFinal) {
      setSolicitudAprobando(solicitud);
      setArchivoSeleccionado(null);
      return;
    }

    try {
      setProcesandoId(solicitud.id);
      const actualizada = await actualizarEstadoSolicitud(
        solicitud.id,
        paso.siguienteEstado
      );
      setSolicitudes((prev) =>
        prev.map((item) => (item.id === actualizada.id ? actualizada : item))
      );
      notify(`${paso.mensajeExito} (${solicitud.referencia})`);
    } catch (err) {
      alert(err.message);
    } finally {
      setProcesandoId(null);
    }
  };

  const confirmarEmision = async (e) => {
    e.preventDefault();
    if (!solicitudAprobando) return;

    if (!archivoSeleccionado) {
      alert("Por favor selecciona el archivo PDF o imagen de la constancia.");
      return;
    }

    try {
      setSubiendo(true);
      const actualizada = await emitirConConstancia(
        solicitudAprobando.id,
        archivoSeleccionado
      );

      setSolicitudes((prev) =>
        prev.map((item) => (item.id === actualizada.id ? actualizada : item))
      );
      notify(
        `Constancia emitida y entregada a ${solicitudAprobando.solicitante || "estudiante"}.`
      );
      setSolicitudAprobando(null);
      setArchivoSeleccionado(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubiendo(false);
    }
  };

  const confirmarCancelacion = async (e) => {
    e.preventDefault();
    if (!solicitudCancelando) return;

    const motivoLimpio =
      motivoCancelacion.trim() ||
      "Trámite rechazado por validación institucional.";

    try {
      setProcesandoId(solicitudCancelando.id);
      const actualizada = await actualizarEstadoSolicitud(
        solicitudCancelando.id,
        "Cancelada",
        motivoLimpio
      );
      setSolicitudes((prev) =>
        prev.map((item) => (item.id === actualizada.id ? actualizada : item))
      );
      notify(`Solicitud ${solicitudCancelando.referencia} cancelada.`);
      setSolicitudCancelando(null);
      setMotivoCancelacion("");
    } catch (err) {
      alert(err.message);
    } finally {
      setProcesandoId(null);
    }
  };

  return (
    <>
      <PageTitle
        title="Control de solicitudes"
        description="Gestiona cada trámite paso a paso, emite constancias firmadas o cancela solicitudes con observación."
      >
        <Button variant="secondary" icon="clock" onClick={cargarSolicitudes}>
          Actualizar lista
        </Button>
      </PageTitle>

      <div className="tabs" style={{ marginBottom: "14px" }}>
        {FILTROS_ESTADO.map((estado) => (
          <button
            type="button"
            key={estado}
            className={filtroEstado === estado ? "selected" : ""}
            onClick={() => setFiltroEstado(estado)}
          >
            {estado}
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: "16px" }}>
        <div className="input-search">
          <Icon name="search" size={17} />
          <input
            aria-label="Buscar solicitudes"
            placeholder="Buscar por referencia, estudiante o documento..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <Badge tone="blue">{solicitudesFiltradas.length} trámites</Badge>
      </div>

      <div className="card table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Referencia</th>
                <th>Solicitante</th>
                <th>Documento</th>
                <th>Fecha</th>
                <th>Etapa actual</th>
                <th>Control institucional</th>
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    Cargando solicitudes recibidas...
                  </td>
                </tr>
              ) : solicitudesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    No hay solicitudes en esta categoría.
                  </td>
                </tr>
              ) : (
                solicitudesFiltradas.map((r) => {
                  const yaEmitida = r.estado === "Disponible";
                  const yaCancelada = r.estado === "Cancelada";
                  const siguientePaso = obtenerSiguientePaso(r.estado);
                  const ocupada = procesandoId === r.id;

                  return (
                    <tr key={r.id}>
                      <td>
                        <strong>{r.referencia}</strong>
                      </td>
                      <td>
                        <strong>{r.solicitante || "Estudiante"}</strong>
                        <small>{r.programa}</small>
                      </td>
                      <td>
                        <strong>{r.servicio}</strong>
                        <small>{r.institucion}</small>
                        {yaCancelada && r.observacion && (
                          <small style={{ color: "#b91c1c", display: "block", marginTop: "4px" }}>
                            Motivo: {r.observacion}
                          </small>
                        )}
                      </td>
                      <td>{formatearFecha(r.created_at)}</td>
                      <td>
                        <StatusBadge status={r.estado} />
                      </td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            gap: "8px",
                            alignItems: "center",
                            flexWrap: "wrap",
                          }}
                        >
                          {siguientePaso && (
                            <Button
                              variant={
                                siguientePaso.esEmisionFinal ? "primary" : "secondary"
                              }
                              disabled={ocupada}
                              onClick={() => avanzarEtapa(r)}
                            >
                              {ocupada ? "Actualizando..." : siguientePaso.etiquetaBoton}
                            </Button>
                          )}

                          {!yaEmitida && !yaCancelada && (
                            <Button
                              variant="ghost"
                              disabled={ocupada}
                              onClick={() => {
                                setSolicitudCancelando(r);
                                setMotivoCancelacion("");
                              }}
                            >
                              Cancelar
                            </Button>
                          )}

                          {yaEmitida && r.documento_url && (
                            <a
                              href={r.documento_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                color: "#2563eb",
                                textDecoration: "underline",
                              }}
                            >
                              Ver constancia
                            </a>
                          )}

                          {yaCancelada && (
                            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
                              Trámite cerrado
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal 1: Subir archivo y completar emisión */}
      {solicitudAprobando && (
        <Modal
          title="Emitir constancia al expediente"
          onClose={() => !subiendo && setSolicitudAprobando(null)}
        >
          <form onSubmit={confirmarEmision}>
            <p style={{ marginBottom: "14px" }}>
              Estás completando el paso final de{" "}
              <strong>{solicitudAprobando.servicio}</strong> (
              {solicitudAprobando.referencia}) para{" "}
              <strong>{solicitudAprobando.solicitante || "el estudiante"}</strong>.
            </p>

            <div
              style={{
                border: "2px dashed #cbd5e1",
                borderRadius: "12px",
                padding: "18px",
                background: "#f8fafc",
                marginBottom: "16px",
              }}
            >
              <label
                htmlFor="archivo-constancia"
                style={{
                  display: "block",
                  fontWeight: 600,
                  marginBottom: "8px",
                  cursor: "pointer",
                }}
              >
                Selecciona la constancia firmada (PDF, PNG o JPG):
              </label>

              <input
                id="archivo-constancia"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                disabled={subiendo}
                onChange={(e) => setArchivoSeleccionado(e.target.files?.[0] || null)}
              />

              {archivoSeleccionado && (
                <p style={{ marginTop: "10px", fontSize: "0.88rem", color: "#0f766e" }}>
                  <Icon name="check" size={14} /> Archivo listo:{" "}
                  <strong>{archivoSeleccionado.name}</strong>
                </p>
              )}
            </div>

            <Info icon="shield">
              Al emitir, el documento pasará a estado Disponible en la billetera del
              estudiante.
            </Info>

            <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
              <Button type="submit" icon="check" disabled={subiendo}>
                {subiendo ? "Subiendo constancia..." : "Subir y emitir ahora"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={subiendo}
                onClick={() => setSolicitudAprobando(null)}
              >
                Volver
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Modal 2: Cancelar solicitud con motivo */}
      {solicitudCancelando && (
        <Modal
          title="Cancelar solicitud del estudiante"
          onClose={() => !procesandoId && setSolicitudCancelando(null)}
        >
          <form onSubmit={confirmarCancelacion}>
            <p style={{ marginBottom: "12px" }}>
              Vas a cancelar el trámite <strong>{solicitudCancelando.referencia}</strong> (
              {solicitudCancelando.servicio}) de{" "}
              <strong>{solicitudCancelando.solicitante || "el estudiante"}</strong>.
            </p>

            <label
              htmlFor="motivo-cancelacion"
              style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}
            >
              Motivo o observación para el estudiante:
            </label>
            <textarea
              id="motivo-cancelacion"
              rows={3}
              required
              placeholder="Ej. Documentación incompleta, matrícula pendiente o solicitud duplicada..."
              value={motivoCancelacion}
              onChange={(e) => setMotivoCancelacion(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                marginBottom: "16px",
                fontFamily: "inherit",
              }}
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <Button type="submit" disabled={Boolean(procesandoId)}>
                {procesandoId ? "Cancelando..." : "Confirmar cancelación"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={Boolean(procesandoId)}
                onClick={() => setSolicitudCancelando(null)}
              >
                Cerrar
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}