import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { actualizarEstadoSolicitud } from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import { Button, Icon, Info, Modal, PageTitle, StatusBadge } from "../../components/ui";

export default function Tracking() {
  const { navigate, notify, solicitudActiva, setSolicitudActiva } = useApp();
  const [mostrarModal, setMostrarModal] = useState(false);
  const [cancelando, setCancelando] = useState(false);

  if (!solicitudActiva) {
    return (
      <>
        <PageTitle
          title="Cada paso, a la vista"
          description="Sigue el recorrido de tus solicitudes."
          back={() => navigate("requests")}
        />
        <div className="card" style={{ padding: "32px", textAlign: "center" }}>
          <h3>No has seleccionado ninguna solicitud</h3>
          <p style={{ margin: "8px 0 20px" }}>
            Selecciona una solicitud desde tu lista o crea una nueva para ver su seguimiento.
          </p>
          <Button icon="plus" onClick={() => navigate("new-request")}>
            Nueva solicitud
          </Button>
        </div>
      </>
    );
  }

  const esDisponible = solicitudActiva.estado === "Disponible";
  const esCancelada = solicitudActiva.estado === "Cancelada";
  const puedeCancelar = !esDisponible && !esCancelada;

  const manejarCancelar = async () => {
    try {
      setCancelando(true);
      const actualizada = await actualizarEstadoSolicitud(solicitudActiva.id, "Cancelada");
      setSolicitudActiva(actualizada);
      setMostrarModal(false);
      notify(`Solicitud ${solicitudActiva.referencia} cancelada.`);
    } catch (err) {
      alert("No se pudo cancelar la solicitud: " + err.message);
    } finally {
      setCancelando(false);
    }
  };

  const fechaCreacion = formatearFecha(solicitudActiva.created_at);
  const steps = [
    {
      title: "Presentada",
      text: "Recibimos tu solicitud correctamente.",
      date: fechaCreacion,
      state: "complete",
    },
    {
      title: "Asignada",
      text: `Asignada al departamento de Registro de ${solicitudActiva.institucion}.`,
      date: fechaCreacion,
      state: "complete",
    },
    {
      title: "En revisión",
      text: "Estamos validando tu historial académico.",
      date: esCancelada ? "Cancelada" : "En curso",
      state: esDisponible ? "complete" : esCancelada ? "" : "in-progress",
    },
    {
      title: "Aprobada",
      text: "La institución aprobará tu documento.",
      date: esDisponible ? fechaCreacion : "Pendiente",
      state: esDisponible ? "complete" : "",
    },
    {
      title: "Emitida",
      text: "Tu documento recibirá una firma institucional.",
      date: esDisponible ? fechaCreacion : "Pendiente",
      state: esDisponible ? "complete" : "",
    },
    {
      title: "Disponible",
      text: "Aparecerá en tu billetera, listo para compartir.",
      date: esDisponible ? fechaCreacion : "Pendiente",
      state: esDisponible ? "complete" : "",
    },
  ];

  return (
    <>
      <PageTitle
        title="Cada paso, a la vista"
        description="Sigue el recorrido de tu solicitud."
        back={() => navigate("requests")}
      >
        {puedeCancelar && (
          <Button variant="danger" icon="close" onClick={() => setMostrarModal(true)}>
            Cancelar solicitud
          </Button>
        )}
      </PageTitle>

      <div className="tracking-layout">
        <div className="card tracking-card">
          <div className="table-header">
            <div>
              <span className="eyebrow">{solicitudActiva.referencia}</span>
              <h2>{solicitudActiva.servicio}</h2>
              <p>
                {solicitudActiva.institucion} · {solicitudActiva.programa}
              </p>
            </div>
            <StatusBadge status={solicitudActiva.estado} />
          </div>

          {esCancelada && (
            <Info icon="alert">
              Esta solicitud fue cancelada y ya no será procesada por la institución. Si aún
              necesitas el documento, puedes iniciar una nueva solicitud.
            </Info>
          )}

          <div className="tracking-stepper">
            {steps.map((s) => (
              <div className={`tracking-step ${s.state}`} key={s.title}>
                <span className="track-node">
                  <Icon
                    name={
                      s.state === "complete"
                        ? "check"
                        : s.state === "in-progress"
                          ? "clock"
                          : "lock"
                    }
                    size={17}
                  />
                </span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.text}</p>
                  <small>{s.date}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {mostrarModal && (
        <Modal title="¿Cancelar esta solicitud?" onClose={() => !cancelando && setMostrarModal(false)}>
          <p>
            Vas a cancelar tu solicitud de <strong>{solicitudActiva.servicio}</strong> (
            {solicitudActiva.referencia}). Esta acción detendrá el trámite de inmediato.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
            <Button variant="danger" disabled={cancelando} onClick={manejarCancelar}>
              {cancelando ? "Cancelando..." : "Sí, cancelar solicitud"}
            </Button>
            <Button
              variant="ghost"
              disabled={cancelando}
              onClick={() => setMostrarModal(false)}
            >
              Volver
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}