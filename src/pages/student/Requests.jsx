import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { obtenerSolicitudes } from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import { Button, PageTitle, StatusBadge } from "../../components/ui";

export default function Requests() {
  const { navigate, usuario, setSolicitudActiva } = useApp();
  const [tab, setTab] = useState("Activas");
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
  if (!usuario?.id) return;

  obtenerSolicitudes(usuario.id)
    .then((datos) => setSolicitudes(datos))
    .catch((err) => console.error("Error cargando solicitudes:", err.message))
    .finally(() => setCargando(false));
}, [usuario?.id]);

  const activas = solicitudes.filter(
    (s) => s.estado !== "Disponible" && s.estado !== "Cancelada"
  );
  const completadas = solicitudes.filter((s) => s.estado === "Disponible");
  const canceladas = solicitudes.filter((s) => s.estado === "Cancelada");

  const listaActual =
    tab === "Activas" ? activas : tab === "Completadas" ? completadas : canceladas;

  const conteos = {
    Activas: activas.length,
    Completadas: completadas.length,
    Canceladas: canceladas.length,
  };

  return (
    <>
      <PageTitle
        title="Mis solicitudes"
        description="Cada trámite, más simple. Cada avance, a tu alcance."
      >
        <Button icon="plus" onClick={() => navigate("new-request")}>
          Nueva solicitud
        </Button>
      </PageTitle>

      <div className="tabs">
        {["Activas", "Completadas", "Canceladas"].map((t) => (
          <button
            type="button"
            key={t}
            className={tab === t ? "selected" : ""}
            onClick={() => setTab(t)}
          >
            {t}
            <span className="tab-count">{conteos[t]}</span>
          </button>
        ))}
      </div>

      <div className="card table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Solicitud</th>
                <th>Institución</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "24px" }}>
                    Cargando solicitudes...
                  </td>
                </tr>
              ) : listaActual.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "24px" }}>
                    No tienes solicitudes en esta sección.
                  </td>
                </tr>
              ) : (
                listaActual.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => {
                      setSolicitudActiva(r);
                      navigate(tab === "Completadas" ? "credentials" : "tracking");
                    }}
                    className="clickable-row"
                  >
                    <td>
                      <strong>{r.servicio}</strong>
                      <small>{r.referencia}</small>
                    </td>
                    <td>{r.institucion}</td>
                    <td>{formatearFecha(r.created_at)}</td>
                    <td>
                      <StatusBadge status={r.estado} />
                    </td>
                    <td>→</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}