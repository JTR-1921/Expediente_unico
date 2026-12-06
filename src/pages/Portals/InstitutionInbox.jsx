import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  actualizarEstadoSolicitud,
  obtenerSolicitudes,
} from "../../services/solicitudesService";
import { formatearFecha, obtenerIniciales } from "../../utils/formato";
import { Badge, Button, PageTitle, StatusBadge } from "../../components/ui";

export default function InstitutionInbox() {
  const { notify } = useApp();
  const [rows, setRows] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [actualizandoId, setActualizandoId] = useState(null);

  useEffect(() => {
    obtenerSolicitudes()
      .then((datos) => setRows(datos))
      .catch(() => setRows([]))
      .finally(() => setCargando(false));
  }, []);

  const aprobarYEnviar = async (solicitud) => {
    if (solicitud.estado === "Disponible" || solicitud.estado === "Cancelada") return;

    try {
      setActualizandoId(solicitud.id);
      const actualizada = await actualizarEstadoSolicitud(solicitud.id, "Disponible");

      setRows((prev) =>
        prev.map((r) => (r.id === solicitud.id ? actualizada : r))
      );
      notify(`Solicitud ${solicitud.referencia} aprobada y emitida en Supabase.`);
    } catch (err) {
      alert("No se pudo actualizar la solicitud: " + err.message);
    } finally {
      setActualizandoId(null);
    }
  };

  return (
    <>
      <PageTitle
        title="Bandeja de solicitudes"
        description="Gestiona y emite las solicitudes recibidas de los estudiantes."
      >
        <Badge tone="blue" icon="building">
          Registro Académico
        </Badge>
      </PageTitle>

      <div className="card table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Referencia</th>
                <th>Estudiante</th>
                <th>Servicio</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    Cargando bandeja institucional...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    No hay solicitudes registradas todavía.
                  </td>
                </tr>
              ) : (
                rows.map((r) => {
                  const yaEmitida = r.estado === "Disponible";
                  const yaCancelada = r.estado === "Cancelada";
                  const procesando = actualizandoId === r.id;

                  return (
                    <tr key={r.id}>
                      <td>
                        <strong>{r.referencia}</strong>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>
                            {obtenerIniciales(r.solicitante)}
                          </span>
                          <div>
                            <strong>{r.solicitante}</strong>
                            <small style={{ display: "block" }}>{r.programa}</small>
                          </div>
                        </div>
                      </td>
                      <td>{r.servicio}</td>
                      <td>{formatearFecha(r.created_at)}</td>
                      <td>
                        <StatusBadge status={r.estado} />
                      </td>
                      <td>
                        <Button
                          variant={yaEmitida || yaCancelada ? "ghost" : "secondary"}
                          disabled={yaEmitida || yaCancelada || procesando}
                          onClick={() => aprobarYEnviar(r)}
                        >
                          {procesando
                            ? "Emitiendo..."
                            : yaEmitida
                              ? "Emitida"
                              : yaCancelada
                                ? "Cancelada"
                                : "Aprobar y emitir"}
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}