import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Button, Field, Icon, Info, PageTitle, Stepper, Success } from "../../components/ui";

export default function Share() {
  const { usuario, navigate, shares, setShares, notify } = useApp();
  const [step, setStep] = useState(0);
  const [recipient, setRecipient] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("Admisión universitaria");
  const [days, setDays] = useState("7");
  const [copied, setCopied] = useState(false);

  const codigoUsuario = usuario?.identificador_unico || "SF-0000";
  const link = `${window.location.origin}${window.location.pathname}?verificar=valido`;

  if (step === 2) {
    return (
      <div className="narrow-page">
        <Success
          title="Tu historia abre puertas"
          description={`Creaste un acceso seguro para ${recipient}. Estará disponible durante ${days} días.`}
        >
          <Info icon="lock">
            Enlace temporal generado. Puedes revocarlo en cualquier momento desde Mis accesos.
          </Info>
          <div className="share-link">
            <Icon name="link" />
            <span>expediente-unico.do/v/{codigoUsuario}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard
                  ?.writeText(link)
                  .then(() => {
                    setCopied(true);
                    notify("Enlace copiado al portapapeles.");
                  })
                  .catch(() => setCopied(false));
              }}
            >
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>
          <Button icon="lock" onClick={() => navigate("access")}>
            Administrar accesos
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
        title="Comparte tu esfuerzo"
        description="Tú eliges qué compartir, con quién y por cuánto tiempo."
        back={() => navigate("home")}
      >
        <Button variant="secondary" icon="lock" onClick={() => navigate("access")}>
          Mis accesos
        </Button>
      </PageTitle>

      <div className="narrow-page">
        <Stepper labels={["Configurar acceso", "Revisar y compartir"]} current={step} />
        <form
          className="card wizard-card"
          onSubmit={(e) => {
            e.preventDefault();
            if (step === 0) {
              setStep(1);
            } else {
              setShares([
                ...shares,
                {
                  recipient: recipient.trim(),
                  email: email.trim(),
                  purpose,
                  days,
                  count: 1,
                },
              ]);
              setStep(2);
            }
          }}
        >
          {step === 0 ? (
            <>
              <h2>Una puerta, bajo tu control</h2>
              <p>Solo el destinatario podrá consultar los documentos seleccionados.</p>
              <div className="form-row">
                <Field label="Destinatario">
                  <input
                    required
                    placeholder="Ej. Admisiones Universidad o Empresa"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                  />
                </Field>
                <Field label="Correo electrónico">
                  <input
                    type="email"
                    required
                    placeholder="contacto@institucion.edu.do"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>
              </div>
              <div className="form-row">
                <Field label="Propósito">
                  <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                    <option value="Admisión universitaria">Admisión universitaria</option>
                    <option value="Solicitud de empleo">Solicitud de empleo</option>
                    <option value="Programa de becas">Programa de becas</option>
                    <option value="Trámite legal">Trámite legal</option>
                  </select>
                </Field>
                <Field label="Vigencia del acceso">
                  <select value={days} onChange={(e) => setDays(e.target.value)}>
                    <option value="7">7 días</option>
                    <option value="15">15 días</option>
                    <option value="30">30 días</option>
                  </select>
                </Field>
              </div>
            </>
          ) : (
            <>
              <h2>Confirma los permisos de acceso</h2>
              <p>Verifica los datos del destinatario antes de generar el enlace.</p>
              <dl className="detail-list">
                <div>
                  <dt>Destinatario</dt>
                  <dd>{recipient}</dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>{email}</dd>
                </div>
                <div>
                  <dt>Propósito</dt>
                  <dd>{purpose}</dd>
                </div>
                <div>
                  <dt>Duración</dt>
                  <dd>{days} días</dd>
                </div>
              </dl>
            </>
          )}

          <Button type="submit" className="full-width">
            {step === 0 ? "Continuar" : "Generar acceso seguro"}
            <Icon name="arrow" size={17} />
          </Button>
          {step > 0 && (
            <Button variant="ghost" className="full-width" onClick={() => setStep(0)}>
              Volver atrás
            </Button>
          )}
        </form>
      </div>
    </>
  );
}