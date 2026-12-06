import { useApp } from "../../context/AppContext";
import { Badge, Button, Icon, PageTitle, QR } from "../../components/ui";

export default function CredentialDetail() {
  const { usuario, navigate, notify } = useApp();

  const titulo = "Credencial académica";
  const institucion = "Institución educativa";
  const fecha = new Date().toLocaleDateString("es-DO");

  const descargarCopia = () => {
    const contenido = `EXPEDIENTE ÚNICO — COPIA DE DEMOSTRACIÓN\n\n${titulo}\n${usuario?.nombre || "Usuario"}\n${institucion}\nFecha: ${fecha}\n${usuario?.identificador_unico || "SF-0000"}`;
    const url = URL.createObjectURL(new Blob([contenido], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "credencial-expediente.txt";
    a.click();
    URL.revokeObjectURL(url);
    notify("Se descargó una copia del documento.");
  };

  return (
    <>
      <PageTitle
        title={titulo}
        description={`Emitido el ${fecha}`}
        back={() => navigate("credentials")}
      >
        <Button icon="share" onClick={() => navigate("share")}>
          Compartir credencial
        </Button>
      </PageTitle>

      <div className="detail-layout">
        <div className="document-surround">
          <div className="document-paper">
            <div className="document-seal">
              <Icon name="cap" size={40} />
            </div>
            <span className="eyebrow">EXPEDIENTE ÚNICO</span>
            <h2>{institucion}</h2>
            <div className="document-rule" />
            <p>
              Por cuanto ha cumplido satisfactoriamente
              <br />
              con todos los requisitos académicos, se otorga a
            </p>
            <h1>{usuario?.nombre || "Usuario"}</h1>
            <p>el presente</p>
            <h2 className="document-title">{titulo}</h2>
            <div className="document-signatures">
              <span>
                <i>Dirección académica</i>
                <small>Firma digital verificada</small>
              </span>
              <span>
                <i>Registro institucional</i>
                <small>{fecha}</small>
              </span>
            </div>
            <div className="document-mark">VISTA PREVIA · DOCUMENTO VERIFICABLE</div>
          </div>

          <button type="button" className="text-link" onClick={descargarCopia}>
            <Icon name="download" size={16} />
            Descargar copia de demostración
          </button>
        </div>

        <div className="detail-aside">
          <div className="card">
            <h2>Confianza que puedes verificar</h2>
            <Badge tone="green" icon="check">
              Oficial verificado
            </Badge>
            <div className="verification-qr">
              <QR onClick={() => navigate("verify")} />
              <p>
                Consulta la autenticidad
                <br />
                de esta credencial.
              </p>
              <button type="button" className="text-link" onClick={() => navigate("verify")}>
                Verificación pública
                <Icon name="external" size={14} />
              </button>
            </div>
            <dl className="detail-list">
              <div>
                <dt>Emitido a</dt>
                <dd>{usuario?.nombre || "Usuario"}</dd>
              </div>
              <div>
                <dt>Identificador</dt>
                <dd>{usuario?.identificador_unico || "Sin asignar"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}