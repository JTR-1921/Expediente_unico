import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Badge, Button, Icon, Info, Modal, PageTitle, SectionHeading } from "../../components/ui";

export default function Access() {
  const { usuario, navigate, shares, share, notify } = useApp();
  const listaShares = Array.isArray(shares) ? shares : Array.isArray(share) ? share : [];
  const [revokedIndexes, setRevokedIndexes] = useState([]);
  const [confirmTarget, setConfirmTarget] = useState(null);

  const confirmarRevocacion = () => {
    if (confirmTarget === null) return;
    setRevokedIndexes([...revokedIndexes, confirmTarget]);
    setConfirmTarget(null);
    notify("Acceso revocado. Tus documentos siguen protegidos.");
  };

  return (
    <>
      <PageTitle
        title="Tus documentos. Tus reglas."
        description="Administra quién puede consultar tu historia académica."
      >
        <Button icon="plus" onClick={() => navigate("share")}>
          Nuevo acceso
        </Button>
      </PageTitle>

      <SectionHeading title="Accesos compartidos" />

      {listaShares.length === 0 ? (
        <div className="card" style={{ padding: "32px", textAlign: "center", marginBottom: "24px" }}>
          <h3>Aún no has compartido tu expediente</h3>
          <p style={{ margin: "8px 0 20px" }}>
            Crea un enlace seguro y temporal cuando necesites presentar tus credenciales.
          </p>
          <Button icon="share" onClick={() => navigate("share")}>
            Compartir ahora
          </Button>
        </div>
      ) : (
        <div className="access-grid">
          {listaShares.map((s, i) => {
            const isRevoked = revokedIndexes.includes(i);
            return (
              <div className="card access-card" key={`${s.recipient}-${i}`}>
                <div className="access-heading">
                  <span className="square-icon lilac-icon">
                    <Icon name="building" size={23} />
                  </span>
                  <Badge tone={isRevoked ? "red" : "green"} icon={isRevoked ? "alert" : "clock"}>
                    {isRevoked ? "Revocado" : `Vence en ${s.days} días`}
                  </Badge>
                </div>
                <h2>{s.recipient}</h2>
                <p>{s.email}</p>
                <dl className="detail-list">
                  <div>
                    <dt>Propósito</dt>
                    <dd>{s.purpose}</dd>
                  </div>
                  <div>
                    <dt>Documentos</dt>
                    <dd>{s.count} documento(s) compartido(s)</dd>
                  </div>
                  <div>
                    <dt>Última consulta</dt>
                    <dd>Sin consultas</dd>
                  </div>
                </dl>
                <div className="access-actions">
                  <Button
                    variant="secondary"
                    icon="external"
                    onClick={() => navigate(isRevoked ? "verify-revoked" : "verify")}
                  >
                    Verificar acceso
                  </Button>
                  {!isRevoked && (
                    <Button variant="danger" icon="close" onClick={() => setConfirmTarget(i)}>
                      Revocar
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <section className="access-history">
        <SectionHeading title="Historial de consultas" />
        <div className="card table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Destinatario</th>
                  <th>Actividad</th>
                  <th>Fecha y hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {revokedIndexes.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center", padding: "24px" }}>
                      No hay actividad de consultas o revocaciones registrada aún.
                    </td>
                  </tr>
                ) : (
                  revokedIndexes.map((idx) => (
                    <tr key={idx}>
                      <td>
                        <strong>{usuario?.nombre || "Usuario"}</strong>
                        <small>Titular del expediente</small>
                      </td>
                      <td>Revocó el acceso de {listaShares[idx]?.recipient}</td>
                      <td>Hoy · Ahora</td>
                      <td>
                        <Badge icon="alert" tone="red" small>
                          Acceso revocado
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Info icon="shield">
        Revocar un acceso es inmediato. El destinatario ya no podrá consultar tus documentos.
      </Info>

      {confirmTarget !== null && (
        <Modal title="¿Cerrar esta puerta?" onClose={() => setConfirmTarget(null)}>
          <p>
            Al revocar el acceso de <strong>{listaShares[confirmTarget]?.recipient}</strong>, el enlace
            dejará de funcionar inmediatamente.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <Button variant="danger" onClick={confirmarRevocacion}>
              Sí, revocar acceso
            </Button>
            <Button variant="ghost" onClick={() => setConfirmTarget(null)}>
              Cancelar
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}