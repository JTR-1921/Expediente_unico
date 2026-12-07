import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { obtenerSolicitudes } from "../../services/solicitudesService";
import { formatearFecha, obtenerIniciales, primerNombre } from "../../utils/formato";
import { Button, Icon, SectionHeading, StatusBadge } from "../../components/ui";

export default function Dashboard() {
  const { usuario, navigate, shares=[], setSolicitudActiva } = useApp();
  const [solicitudes, setSolicitudes] = useState([]);

  useEffect(() => {
  if (!usuario?.id) return;

  obtenerSolicitudes(usuario.id)
    .then((datos) => setSolicitudes(datos))
    .catch(() => setSolicitudes([]));
}, [usuario?.id]);

  const activas = solicitudes.filter((s) => s.estado !== "Disponible" && s.estado !== "Cancelada");
  const fechaHoy = formatearFecha(new Date().toISOString());

  return (
    <>
      <div className="page-intro dashboard-intro">
        <div>
          <div className="hello-label">
            <span className="greeting-line" />
            QUÉ BUENO VERTE DE NUEVO
          </div>
          <h1>
            Hola, {primerNombre(usuario?.nombre)}
            <span className="heading-period">.</span>
          </h1>
          <p>Tu historia académica, segura y siempre contigo.</p>
        </div>
        <div className="intro-actions">
          <span className="today">
            <Icon name="calendar" size={15} />
            {fechaHoy}
          </span>
          <Button icon="plus" onClick={() => navigate("new-request")}>
            Nueva solicitud
          </Button>
        </div>
      </div>

      <div className="overview-grid">
        <div className="identity-card">
          <div className="identity-orbit orbit-one" />
          <div className="identity-orbit orbit-two" />
          <div className="identity-orbit orbit-three" />
          <div className="identity-top">
            <span>
              <Icon name="wallet" size={17} />
              MI IDENTIDAD ACADÉMICA
            </span>
            <span className="identity-mini-logo">
              e<span>u</span>
            </span>
          </div>
          <div className="identity-person">
            <span className="identity-avatar">{obtenerIniciales(usuario?.nombre)}</span>
            <div>
              <h2>{usuario?.nombre || "Usuario"}</h2>
              <p>Estudiante · República Dominicana</p>
            </div>
          </div>
          <div className="identity-bottom">
            <div>
              <span>IDENTIFICADOR ÚNICO</span>
              <strong>
                {usuario?.identificador_unico || "Sin asignar"} <Icon name="lock" size={12} />
              </strong>
            </div>
            <span className="identity-verified">
              <Icon name="shield" size={14} />
              Identidad verificada
            </span>
          </div>
        </div>

        <div className="overview-summary card">
          <div className="summary-heading">
            <h2>Tu futuro toma forma</h2>
            <span className="subtle-icon">
              <Icon name="activity" size={18} />
            </span>
          </div>
          <p>Cada logro cuenta. Y aquí están los tuyos.</p>
          <div className="stats-row">
            <button type="button" onClick={() => navigate("credentials")}>
              <strong>
                00
                <span className="stat-dot green-dot" />
              </strong>
              <span>Credenciales</span>
            </button>
            <button type="button" onClick={() => navigate("requests")}>
              <strong>
                {String(activas.length).padStart(2, "0")}
                <span className="stat-dot amber-dot" />
              </strong>
              <span>Solicitudes activas</span>
            </button>
            <button type="button" onClick={() => navigate("access")}>
              <strong>
                {String(shares.length).padStart(2, "0")}
                <span className="stat-dot blue-dot" />
              </strong>
              <span>Accesos compartidos</span>
            </button>
          </div>
          <div className="summary-actions">
            <button type="button" onClick={() => navigate("new-request")}>
              <Icon name="plus" size={17} />
              Solicitar documento
              <Icon name="arrow" size={16} />
            </button>
            <button type="button" onClick={() => navigate("share")}>
              <Icon name="share" size={18} />
              Compartir
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </div>

      <section className="credentials-section">
        <SectionHeading
          title="Tu esfuerzo, hecho credencial"
          link="Ver mi expediente"
          onClick={() => navigate("credentials")}
        />
        <div className="card" style={{ padding: "24px", textAlign: "center" }}>
          <p>Aún no tienes credenciales emitidas en tu billetera.</p>
        </div>
      </section>

      <div className="dashboard-lower">
        <section className="requests-section">
          <SectionHeading
            title="Solicitudes en curso"
            link="Ver todas"
            onClick={() => navigate("requests")}
          />
          <div className="card request-list">
            {activas.length === 0 ? (
              <div style={{ padding: "20px", textAlign: "center" }}>
                <p>No tienes solicitudes en curso en este momento.</p>
              </div>
            ) : (
              activas.slice(0, 3).map((s) => (
                <button
                  type="button"
                  key={s.id}
                  className="request-row"
                  onClick={() => {
                    setSolicitudActiva(s);
                    navigate("tracking");
                  }}
                >
                  <span className="square-icon lilac-icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="request-description">
                    <strong>{s.servicio}</strong>
                    <small>
                      {s.institucion} <span>·</span> {s.referencia}
                    </small>
                  </span>
                  <span className="request-status">
                    <StatusBadge status={s.estado} />
                    <small>{formatearFecha(s.created_at)}</small>
                  </span>
                  <Icon name="chevron" size={16} />
                </button>
              ))
            )}
            <div className="request-note">
              <Icon name="clock" size={14} />
              <span>Te avisaremos cuando tus documentos estén listos.</span>
            </div>
          </div>
        </section>

        <section className="activity-section">
          <SectionHeading
            title="Lo más reciente"
            link="Ver todo"
            onClick={() => navigate("notifications")}
          />
          <div className="card activity-card" style={{ padding: "24px" }}>
            <p>
              Aquí verás las actualizaciones cuando tus instituciones emitan o revisen tus
              documentos.
            </p>
          </div>
        </section>
      </div>

      <div className="dashboard-footnote">
        <Icon name="lock" size={13} />
        Tus datos son tuyos. Cifrados, verificados y bajo tu control.
        <span>Expediente único · Hecho para tu futuro.</span>
      </div>
    </>
  );
}