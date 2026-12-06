import { useApp } from "../../context/AppContext";
import { formatearFecha } from "../../utils/formato";
import { Button, Icon, PageTitle, StatusBadge } from "../../components/ui";

export default function Tracking() {
  const { navigate, solicitudActiva } = useApp();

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
      date: "En curso",
      state: solicitudActiva.estado === "Disponible" ? "complete" : "in-progress",
    },
    {
      title: "Aprobada",
      text: "La institución aprobará tu documento.",
      date: solicitudActiva.estado === "Disponible" ? fechaCreacion : "Pendiente",
      state: solicitudActiva.estado === "Disponible" ? "complete" : "",
    },
    {
      title: "Emitida",
      text: "Tu documento recibirá una firma institucional.",
      date: solicitudActiva.estado === "Disponible" ? fechaCreacion : "Pendiente",
      state: solicitudActiva.estado === "Disponible" ? "complete" : "",
    },
    {
      title: "Disponible",
      text: "Aparecerá en tu billetera, listo para compartir.",
      date: solicitudActiva.estado === "Disponible" ? fechaCreacion : "Pendiente",
      state: solicitudActiva.estado === "Disponible" ? "complete" : "",
    },
  ];

  return (
    <>
      <PageTitle
        title="Cada paso, a la vista"
        description="Sigue el recorrido de tu solicitud."
        back={() => navigate("requests")}
      />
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
    </>
  );
}