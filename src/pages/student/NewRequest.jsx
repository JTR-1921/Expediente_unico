import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import { crearSolicitud } from "../../services/solicitudesService";
import { Button, Field, Icon, Info, PageTitle, Stepper, Success } from "../../components/ui";

const INSTITUCIONES_DEFAULT = ["PUCMM", "UNAD", "UASD", "INFOTEP", "MINERD"];

export default function NewRequest() {
  const { usuario, instituciones = [], navigate, setSolicitudActiva } = useApp();

  const listaInstituciones = useMemo(() => {
    const combinadas = [...INSTITUCIONES_DEFAULT];
    const vistas = new Set(combinadas.map((i) => i.trim().toLowerCase()));

    (instituciones || []).forEach((inst) => {
      const nombre = (inst || "").trim();
      const clave = nombre.toLowerCase();
      if (nombre && !vistas.has(clave)) {
        vistas.add(clave);
        combinadas.push(nombre);
      }
    });

    return combinadas;
  }, [instituciones]);

  const [step, setStep] = useState(0);
  const [service, setService] = useState("Récord de notas");
  const [institution, setInstitution] = useState(listaInstituciones[0] || "PUCMM");
  const [program, setProgram] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [solicitudCreada, setSolicitudCreada] = useState(null);

  useEffect(() => {
    if (!institution && listaInstituciones.length > 0) {
      setInstitution(listaInstituciones[0]);
    }
  }, [institution, listaInstituciones]);

  const manejarContinuar = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    const institucionFinal = institution || listaInstituciones[0] || "PUCMM";
    const referencia = `SF-${new Date().getFullYear()}-${Math.floor(
      10000 + Math.random() * 90000
    )}`;

    try {
      setGuardando(true);
      const creada = await crearSolicitud({
        referencia,
        servicio: service,
        institucion: institucionFinal,
        programa: program,
        solicitante: usuario?.nombre || "Usuario",
        usuario_id: usuario.id,
      });
      setSolicitudCreada(creada);
      setStep(4);
    } catch (err) {
      alert("No se pudo guardar la solicitud: " + err.message);
    } finally {
      setGuardando(false);
    }
  };

  if (step === 4) {
    return (
      <div className="narrow-page">
        <Success
          title="¡Tu solicitud va en camino!"
          description="La institución recibió tu solicitud. Te acompañaremos en cada paso."
        >
          <div className="reference-box">
            <span>NÚMERO DE REFERENCIA</span>
            <strong>{solicitudCreada?.referencia}</strong>
          </div>
          <dl className="detail-list">
            <div>
              <dt>Servicio</dt>
              <dd>{service}</dd>
            </div>
            <div>
              <dt>Institución</dt>
              <dd>{institution}</dd>
            </div>
            <div>
              <dt>Tiempo estimado</dt>
              <dd>5 días laborables</dd>
            </div>
          </dl>
          <Button
            icon="activity"
            onClick={() => {
              setSolicitudActiva(solicitudCreada);
              navigate("tracking");
            }}
          >
            Dar seguimiento a mi solicitud
          </Button>
          <Button variant="ghost" onClick={() => navigate("dashboard")}>
            Volver al inicio
          </Button>
        </Success>
      </div>
    );
  }

  return (
    <>
      <PageTitle
        title="Nueva solicitud"
        description="Tus documentos, directo de la institución a tu billetera."
        back={() => navigate("requests")}
      />
      <div className="narrow-page">
        <Stepper labels={["Servicio", "Institución", "Requisitos", "Confirmar"]} current={step} />
        <form className="card wizard-card" onSubmit={manejarContinuar}>
          <span className="eyebrow">PASO {step + 1} DE 4</span>

          {step === 0 && (
            <>
              <h2>¿Qué documento necesitas?</h2>
              <p>Selecciona el trámite académico que deseas solicitar.</p>
              <Field label="Tipo de documento">
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="Récord de notas">Récord de notas</option>
                  <option value="Certificado de estudios">Certificado de estudios</option>
                  <option value="Título oficial">Título oficial</option>
                  <option value="Constancia de inscripción">Constancia de inscripción</option>
                </select>
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <h2>¿A qué institución lo solicitas?</h2>
              <p>Indica la entidad emisora y tu programa académico.</p>
              <Field label="Institución educativa">
                <select value={institution} onChange={(e) => setInstitution(e.target.value)}>
                  {listaInstituciones.map((inst) => (
                    <option key={inst} value={inst}>
                      {inst}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Carrera o programa">
                <input
                  required
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  placeholder="Ej. Ingeniería de Sistemas"
                />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <h2>Requisitos y tiempos</h2>
              <p>Verifica los detalles administrativos antes de confirmar.</p>
              <dl className="detail-list">
                <div>
                  <dt>Titular</dt>
                  <dd>{usuario?.nombre || "Usuario"}</dd>
                </div>
                <div>
                  <dt>Costo estimado</dt>
                  <dd>RD$ 500.00</dd>
                </div>
                <div>
                  <dt>Tiempo estimado</dt>
                  <dd>5 días laborables</dd>
                </div>
              </dl>
              <Info icon="help">
                Este es un prototipo. No se realizarán cobros reales al enviar la solicitud.
              </Info>
            </>
          )}

          {step === 3 && (
            <>
              <h2>Revisa tu solicitud</h2>
              <p>Un último vistazo y estará lista.</p>
              <dl className="detail-list confirmation-details">
                <div>
                  <dt>Solicitante</dt>
                  <dd>{usuario?.nombre || "Usuario"}</dd>
                </div>
                <div>
                  <dt>Servicio</dt>
                  <dd>{service}</dd>
                </div>
                <div>
                  <dt>Institución</dt>
                  <dd>{institution}</dd>
                </div>
                <div>
                  <dt>Programa</dt>
                  <dd>{program}</dd>
                </div>
                <div>
                  <dt>Tiempo estimado</dt>
                  <dd>5 días laborables</dd>
                </div>
              </dl>
              <label style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "12px" }}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>Confirmo que los datos de mi solicitud son correctos.</span>
              </label>
            </>
          )}

          <Button
            type="submit"
            className="full-width"
            disabled={(step === 3 && !agreed) || guardando}
          >
            {step === 3 ? (guardando ? "Enviando..." : "Confirmar solicitud") : "Continuar"}
            <Icon name="arrow" size={17} />
          </Button>

          {step > 0 && (
            <Button
              type="button"
              variant="ghost"
              className="full-width"
              onClick={() => setStep(step - 1)}
            >
              Volver al paso anterior
            </Button>
          )}
        </form>
      </div>
    </>
  );
}