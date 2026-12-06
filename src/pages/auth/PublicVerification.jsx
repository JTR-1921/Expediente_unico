import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Badge, Icon, Logo } from "../../components/ui";

export default function PublicVerification({ initialStatus = "valid" }) {
  const { usuario, navigate } = useApp();
  const [status, setStatus] = useState(initialStatus);

  const states = {
    valid: {
      title: "Credencial auténtica y vigente",
      subtitle: "La firma digital institucional coincide con el registro oficial.",
      icon: "shield",
      tone: "green",
    },
    revoked: {
      title: "Acceso revocado por el titular",
      subtitle: "El propietario de este expediente cerró el permiso de consulta.",
      icon: "alert",
      tone: "red",
    },
    altered: {
      title: "Documento alterado",
      subtitle: "La huella criptográfica no coincide con el archivo emitido.",
      icon: "close",
      tone: "red",
    },
    unknown: {
      title: "No verificable",
      subtitle: "No se encontró un registro válido asociado a este enlace.",
      icon: "help",
      tone: "amber",
    },
  };

  const current = states[status] || states.valid;

  return (
    <div className="public-verify">
      <header>
        <Logo />
        <Badge tone="blue" icon="shield">
          Portal de verificación pública
        </Badge>
      </header>

      <main>
        <div className="card verify-card">
          <div className={`verify-status tone-${current.tone}`}>
            <Icon name={current.icon} size={32} />
          </div>
          <h1>{current.title}</h1>
          <p>{current.subtitle}</p>

          {status === "valid" && (
            <dl className="detail-list">
              <div>
                <dt>Titular</dt>
                <dd>{usuario?.nombre || "Titular verificado"}</dd>
              </div>
              <div>
                <dt>Identificador</dt>
                <dd>{usuario?.identificador_unico || "SF-VERIFICADO"}</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>Activo y verificable</dd>
              </div>
            </dl>
          )}

          <div className="verify-demo-switches">
            {["valid", "revoked", "altered", "unknown"].map((s) => (
              <button
                type="button"
                key={s}
                className={status === s ? "selected" : ""}
                onClick={() => setStatus(s)}
              >
                {s === "valid"
                  ? "Válido"
                  : s === "revoked"
                    ? "Revocado"
                    : s === "altered"
                      ? "Alterado"
                      : "No verificable"}
              </button>
            ))}
          </div>

          <button type="button" className="text-link" onClick={() => navigate("home")}>
            Volver a mi billetera
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </main>

      <footer>La confianza empieza con una historia verificable.</footer>
    </div>
  );
}