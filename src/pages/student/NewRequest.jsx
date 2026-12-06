import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { crearSolicitud } from "../../services/solicitudesService";
import { Button, Field, Icon, Info, PageTitle, Stepper, Success } from "../../components/ui";

export default function NewRequest() {
  const { usuario, navigate, setSolicitudActiva } = useApp();

  const [step, setStep] = useState(0);
  const [service, setService] = useState("Récord de notas");
  const [institution, setInstitution] = useState("PUCMM");
  const [program, setProgram] = useState("Ingeniería de Sistemas y Computación");
  const [agreed, setAgreed] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [solicitudCreada, setSolicitudCreada] = useState(null);

  const manejarContinuar = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    try {
      setGuardando(true);
      const creada = await crearSolicitud({
        servicio: service,
        institucion: institution,
        programa: program,
        solicitante: usuario?.nombre || "Usuario",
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
          <Button variant="ghost" onClick={() => navigate("home")}>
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
                  <option value="PUCMM">PUCMM</option>
                  <option value="UASD">UASD</option>
                  <option value="INFOTEP">INFOTEP</option>
                  <option value="MINERD">MINERD</option>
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
            <Button variant="ghost" className="full-width" onClick={() => setStep(step - 1)}>
              Volver al paso anterior
            </Button>
          )}
        </form>
      </div>
    </>
  );
}