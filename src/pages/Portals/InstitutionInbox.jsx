import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  emitirConConstancia,
  obtenerSolicitudes,
} from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import {
  Button,
  Icon,
  Info,
  Modal,
  PageTitle,
  StatusBadge,
} from "../../components/ui";

export default function InstitutionInbox() {
  const { notify } = useApp();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Estados para el modal de subida de constancia
  const [solicitudAprobando, setSolicitudAprobando] = useState(null);
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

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

  const abrirModalEmision = (solicitud) => {
    setSolicitudAprobando(solicitud);
    setArchivoSeleccionado(null);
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
        `Constancia emitida y cargada al expediente de ${solicitudAprobando.solicitante || "estudiante"}.`
      );
      setSolicitudAprobando(null);
      setArchivoSeleccionado(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <>
      <PageTitle
        title="Bandeja de solicitudes"
        description="Revisa los trámites pendientes, adjunta la constancia oficial y emítela al expediente del estudiante."
      >
        <Button variant="secondary" icon="clock" onClick={cargarSolicitudes}>
          Actualizar lista
        </Button>
      </PageTitle>

      <div className="card table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Referencia</th>
                <th>Solicitante</th>
                <th>Documento solicitado</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    Cargando solicitudes recibidas...
                  </td>
                </tr>
              ) : solicitudes.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px" }}>
                    No hay solicitudes registradas aún.
                  </td>
                </tr>
              ) : (
                solicitudes.map((r) => {
                  const yaEmitida = r.estado === "Disponible";
                  const yaCancelada = r.estado === "Cancelada";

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
                      </td>
                      <td>{formatearFecha(r.created_at)}</td>
                      <td>
                        <StatusBadge status={r.estado} />
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <Button
                            variant={yaEmitida || yaCancelada ? "ghost" : "secondary"}
                            disabled={yaEmitida || yaCancelada}
                            onClick={() => abrirModalEmision(r)}
                          >
                            {yaEmitida
                              ? "Emitida"
                              : yaCancelada
                                ? "Cancelada"
                                : "Subir y emitir"}
                          </Button>

                          {r.documento_url && (
                            <a
                              href={r.documento_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={r.documento_nombre || "Ver constancia"}
                              style={{
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                color: "#2563eb",
                                textDecoration: "underline",
                              }}
                            >
                              Ver archivo
                            </a>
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

      {solicitudAprobando && (
        <Modal
          title="Emitir constancia al expediente"
          onClose={() => !subiendo && setSolicitudAprobando(null)}
        >
          <form onSubmit={confirmarEmision}>
            <p style={{ marginBottom: "14px" }}>
              Estás aprobando <strong>{solicitudAprobando.servicio}</strong> (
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
              Al emitir, el documento quedará disponible inmediatamente en la billetera
              del estudiante con sello de verificación institucional.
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
                Cancelar
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}