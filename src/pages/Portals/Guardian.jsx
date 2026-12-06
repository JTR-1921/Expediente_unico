import { useApp } from "../../context/AppContext";
import { Badge, Button, PageTitle } from "../../components/ui";

export default function Guardian() {
  const { changePortal } = useApp();

  return (
    <>
      <PageTitle
        title="Mis representados"
        description="Supervisa y autoriza el uso de las credenciales de tus hijos o representados."
      >
        <Badge tone="green" icon="shield">
          Tutor legal
        </Badge>
      </PageTitle>
      <div className="card" style={{ padding: "32px", textAlign: "center" }}>
        <h3>Aún no tienes representados vinculados</h3>
        <p style={{ margin: "8px 0 20px" }}>
          Cuando un menor de edad vincule tu cuenta como tutor legal, podrás aprobar sus accesos
          aquí.
        </p>
        <Button variant="secondary" onClick={() => changePortal("student")}>
          Volver al portal de estudiante
        </Button>
      </div>
    </>
  );
}