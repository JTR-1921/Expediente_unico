import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { obtenerSolicitudes } from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import { Badge, Button, Icon, Info, PageTitle, StatusBadge } from "../../components/ui";

const PASOS_TRAMITE = [
  {
    numero: 1,
    titulo: "Solicitud recibida",
    descripcion: "Tu trámite ingresó correctamente a la bandeja de la institución.",
  },
  {
    numero: 2,
    titulo: "En revisión académica",
    descripcion: "El departamento de registro valida tu historial y requisitos.",
  },
  {
    numero: 3,
    titulo: "En proceso de emisión",
    descripcion: "Tu documento fue aprobado y está en firma y sellado digital.",
  },
  {
    numero: 4,
    titulo: "Disponible en tu expediente",
    descripcion: "La constancia oficial fue emitida y cargada a tu billetera.",
  },
];

function obtenerIndicePaso(estado) {
  if (estado === "Disponible") return 4;
  if (estado === "En emisión") return 3;
  if (estado === "En revisión") return 2;
  return 1; // "Recibida" o "Pendiente"
}

export default function Tracking() {
  const { navigate, solicitudActiva, usuario, setSolicitudActiva } = useApp();
  const [solicitud, setSolicitud] = useState(solicitudActiva);
  const [cargando, setCargando] = useState(true);

 const sincronizarSolicitud = () => {
  if (!usuario?.id) return;

  setCargando(true);
  obtenerSolicitudes(usuario.id)
    .then((lista) => {
      if (!lista || lista.length === 0) {
        setSolicitud(null);
        setSolicitudActiva(null);
        return;
      }
      const encontrada = solicitudActiva
        ? lista.find((item) => item.id === solicitudActiva.id) || lista[0]
        : lista[0];
      setSolicitud(encontrada);
      setSolicitudActiva(encontrada);
    })
    .catch((err) => console.error("Error sincronizando tracking:", err.message))
    .finally(() => setCargando(false));
};

  useEffect(() => {
    sincronizarSolicitud();
  }, [usuario?.id]);

  if (cargando && !solicitud) {
    return (
      <div className="card" style={{ padding: "32px", textAlign: "center" }}>
        Cargando seguimiento del trámite...
      </div>
    );
  }

  if (!solicitud) {
    return (
      <div className="card" style={{ padding: "32px", textAlign: "center" }}>
        <h3>No hay solicitudes para rastrear</h3>
        <p style={{ margin: "8px 0 20px" }}>
          Crea una solicitud para ver su progreso etapa por etapa.
        </p>
        <Button icon="plus" onClick={() => navigate("new-request")}>
          Nueva solicitud
        </Button>
      </div>
    );
  }

  const cancelada = solicitud.estado === "Cancelada";
  const pasoActual = obtenerIndicePaso(solicitud.estado);

  return (
    <>
      <PageTitle
        title={`Seguimiento · ${solicitud.referencia}`}
        description={`${solicitud.servicio} · ${solicitud.institucion}`}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Button variant="secondary" icon="clock" onClick={sincronizarSolicitud}>
            Actualizar estado
          </Button>
          <Button variant="ghost" onClick={() => navigate("requests")}>
            Volver a solicitudes
          </Button>
        </div>
      </PageTitle>

      <div className="card" style={{ padding: "24px", marginBottom: "18px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px",
            paddingBottom: "16px",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div>
            <span className="eyebrow">CREADA EL {formatearFecha(solicitud.created_at)}</span>
            <h2 style={{ margin: "4px 0 0" }}>{solicitud.servicio}</h2>
            <p style={{ margin: "4px 0 0" }}>
              {solicitud.institucion} · {solicitud.programa}
            </p>
          </div>
          <StatusBadge status={solicitud.estado} />
        </div>

        {cancelada ? (
          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#991b1b",
            }}
          >
            <strong>Esta solicitud fue cancelada por la institución</strong>
            <p style={{ margin: "6px 0 0" }}>
              {solicitud.observacion ||
                "Comunícate con registro académico o envía una nueva solicitud."}
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {PASOS_TRAMITE.map((paso) => {
              const completado = paso.numero < pasoActual || solicitud.estado === "Disponible";
              const activo = paso.numero === pasoActual && solicitud.estado !== "Disponible";

              return (
                <div
                  key={paso.numero}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "14px 16px",
                    borderRadius: "12px",
                    background: activo ? "#eff6ff" : completado ? "#f0fdf4" : "#f8fafc",
                    border: activo
                      ? "1px solid #93c5fd"
                      : completado
                        ? "1px solid #bbf7d0"
                        : "1px solid #e2e8f0",
                  }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      background: completado
                        ? "#16a34a"
                        : activo
                          ? "#2563eb"
                          : "#cbd5e1",
                      color: "#ffffff",
                    }}
                  >
                    {completado ? <Icon name="check" size={14} /> : paso.numero}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <strong>{paso.titulo}</strong>
                      {completado && <Badge tone="green">Completado</Badge>}
                      {activo && <Badge tone="blue">En curso</Badge>}
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.9rem" }}>
                      {paso.descripcion}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {solicitud.estado === "Disponible" && (
          <div
            style={{
              marginTop: "20px",
              paddingTop: "16px",
              borderTop: "1px solid #e2e8f0",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <Button onClick={() => navigate("credentials")}>
              Ver en Mi expediente
            </Button>
            {solicitud.documento_url && (
              <a
                href={solicitud.documento_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  background: "#172143",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Abrir constancia PDF
              </a>
            )}
          </div>
        )}
      </div>

      <Info icon="shield">
        Cada cambio de etapa queda auditado por la institución emisora y se sincroniza
        automáticamente con tu expediente.
      </Info>
    </>
  );
}