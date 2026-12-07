import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import { obtenerSolicitudes } from "../../services/solicitudesService";
import { formatearFecha } from "../../utils/formato";
import {
  Badge,
  Button,
  Icon,
  Info,
  PageTitle,
  RecordTabs,
  SectionHeading,
  StatusBadge,
} from "../../components/ui";

const TIMELINE_INICIAL = [
  { level: "Primaria", name: "Sin registros aún", institution: "Aún no hay registros", period: "", status: "Sin registros" },
  { level: "Secundaria", name: "Sin registros aún", institution: "Aún no hay registros", period: "", status: "Sin registros" },
  { level: "Técnico", name: "Sin registros aún", institution: "Aún no hay registros", period: "", status: "Sin registros" },
  { level: "Grado", name: "Sin registros aún", institution: "Aún no hay registros", period: "", status: "Sin registros" },
  { level: "Posgrado", name: "El próximo capítulo lo escribes tú", institution: "Aún no hay registros", period: "", status: "Sin registros" },
  { level: "Cursos", name: "Sin registros aún", institution: "Aún no hay registros", period: "", status: "Sin registros" },
];

export default function Records() {
  const { usuario, page, navigate, submittedSearch, setCredencialActiva } = useApp();
  const [filter, setFilter] = useState(submittedSearch || "");
  const [provenance, setProvenance] = useState("Todos los documentos");
  const [credentials, setCredentials] = useState([]);
  const [cargando, setCargando] = useState(true);
  const grades = [];

  useEffect(() => {
    setFilter(submittedSearch || "");
  }, [submittedSearch]);

  useEffect(() => {
    if (!usuario?.id) return;

    setCargando(true);
    obtenerSolicitudes(usuario.id)
      .then((datos) => {
        const emitidas = (datos || [])
          .filter((s) => s.estado === "Disponible")
          .map((s) => ({
            id: s.id,
            code: s.referencia,
            title: s.servicio,
            institution: s.institucion,
            program: s.programa,
            date: formatearFecha(s.created_at),
            status: "Disponible",
            provenance: "Oficial verificado",
            holder: s.solicitante || usuario?.nombre || "Estudiante",
            documento_url: s.documento_url,
            documento_nombre: s.documento_nombre,
          }));
        setCredentials(emitidas);
      })
      .catch((err) => console.error("Error cargando credenciales:", err.message))
      .finally(() => setCargando(false));
  }, [usuario?.id, usuario?.nombre]);

  const credencialesFiltradas = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return credentials.filter((c) => {
      const coincideTexto =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.institution.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q);

      const coincideProcedencia =
        provenance === "Todos los documentos" ||
        provenance === "Institucional" ||
        c.provenance === provenance;

      return coincideTexto && coincideProcedencia;
    });
  }, [credentials, filter, provenance]);

  const abrirDetalle = (credencial) => {
    setCredencialActiva(credencial);
    navigate("detail");
  };

  return (
    <>
      <PageTitle
        title="Mi expediente"
        description="Una historia de esfuerzo. Un lugar para todos tus logros."
      >
        <Badge>Identidad verificada</Badge>
      </PageTitle>

      <RecordTabs page={page} navigate={navigate} />

      {page === "credentials" && (
        <>
          <div className="toolbar">
            <div className="input-search">
              <Icon name="search" size={17} />
              <input
                aria-label="Buscar credenciales"
                placeholder="Buscar por documento o institución"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
            <select
              aria-label="Filtrar por procedencia"
              value={provenance}
              onChange={(e) => setProvenance(e.target.value)}
            >
              <option value="Todos los documentos">Todos los documentos</option>
              <option value="Oficial verificado">Oficial verificado</option>
              <option value="Institucional">Institucional</option>
              <option value="Pendiente de validación">Pendiente de validación</option>
              <option value="Personal">Personal</option>
            </select>
          </div>

          {cargando ? (
            <div className="card" style={{ padding: "32px", textAlign: "center" }}>
              Cargando credenciales emitidas...
            </div>
          ) : credencialesFiltradas.length === 0 ? (
            <div className="card" style={{ padding: "32px", textAlign: "center" }}>
              <h3>Aún no tienes credenciales emitidas</h3>
              <p style={{ margin: "8px 0 20px" }}>
                Cuando tus instituciones emitan tus documentos oficiales, aparecerán aquí.
              </p>
              <Button icon="plus" onClick={() => navigate("new-request")}>
                Solicitar mi primer documento
              </Button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
                gap: "16px",
                marginBottom: "20px",
              }}
            >
              {credencialesFiltradas.map((cred) => (
                <div
                  key={cred.id}
                  className="card"
                  style={{
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "14px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "10px",
                      }}
                    >
                      <span className="eyebrow">{cred.code}</span>
                      <StatusBadge status={cred.status} />
                    </div>

                    <h3 style={{ margin: "0 0 6px" }}>{cred.title}</h3>
                    <p style={{ margin: 0, fontSize: "0.92rem" }}>
                      {cred.institution} · {cred.program}
                    </p>

                    {cred.documento_url && (
                      <span
                        style={{
                          display: "inline-block",
                          marginTop: "10px",
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          color: "#0f766e",
                        }}
                      >
                        ● Constancia oficial adjunta ({cred.documento_nombre || "PDF"})
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                      paddingTop: "12px",
                      borderTop: "1px solid #e2e8f0",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span>Emitida: {cred.date}</span>

                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      {cred.documento_url && (
                        <a
                          href={cred.documento_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontWeight: 600,
                            color: "#2563eb",
                            textDecoration: "underline",
                          }}
                        >
                          Ver PDF
                        </a>
                      )}
                      <button
                        type="button"
                        className="inline-link"
                        onClick={() => abrirDetalle(cred)}
                        style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
                      >
                        Detalle <Icon name="arrow" size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Info icon="shield">
            La procedencia de cada documento siempre está visible. Solo las instituciones
            autorizadas pueden emitir credenciales oficiales.
          </Info>
        </>
      )}

      {page === "trajectory" && (
        <div className="card timeline-card">
          <SectionHeading title="Cada etapa es parte de ti" />
          <div className="academic-timeline">
            {TIMELINE_INICIAL.map((t) => (
              <div className="academic-event muted-event" key={t.level}>
                <div className="timeline-node">
                  <Icon name="plus" size={17} />
                </div>
                <div className="academic-event-body">
                  <span className="eyebrow">{t.level}</span>
                  <h3>{t.name}</h3>
                  <p>{t.institution}</p>
                  {t.period && <small>{t.period}</small>}
                </div>
                <Badge tone="gray" icon="clock">
                  {t.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "results" && (
        <>
          <div className="result-summary">
            <div className="card">
              <span>Índice académico</span>
              <strong>
                -- <small>/ 4.0</small>
              </strong>
              <Badge tone="gray" icon="clock">
                Sin calificaciones
              </Badge>
            </div>
            <div className="card">
              <span>Créditos aprobados</span>
              <strong>
                0 <small>/ 0</small>
              </strong>
              <div className="progress-track">
                <span style={{ width: "0%" }} />
              </div>
            </div>
            <div className="card">
              <span>Período académico</span>
              <strong className="period-value">Sin período activo</strong>
              <small>Aún sin registros institucionales</small>
            </div>
          </div>

          <div className="card table-card">
            <div className="table-header">
              <h2>Resultados académicos</h2>
              <Badge tone="blue" icon="building">
                Institucional
              </Badge>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Asignatura</th>
                    <th>Calificación</th>
                    <th>Escala</th>
                    <th>Créditos</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center", padding: "24px" }}>
                        Aún no hay calificaciones registradas en tu expediente.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          <Info icon="edit">
            ¿Ves un dato que no está correcto?{" "}
            <button
              type="button"
              className="inline-link"
              onClick={() => navigate("rectification")}
            >
              Solicita una rectificación
            </button>{" "}
            a la institución emisora.
          </Info>
        </>
      )}
    </>
  );
}