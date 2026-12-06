import { useApp } from "../../context/AppContext";
import { Badge, Button, PageTitle } from "../../components/ui";

export default function InstitutionOther() {
  const { page, navigate } = useApp();

  const titulos = {
    students: {
      title: "Estudiantes vinculados",
      desc: "Consulta los expedientes activos asociados a tu institución.",
    },
    documents: {
      title: "Documentos emitidos",
      desc: "Historial de credenciales firmadas digitalmente por Registro.",
    },
    reports: {
      title: "Reportes e indicadores",
      desc: "Métricas de emisión y tiempos de respuesta institucional.",
    },
  };

  const info = titulos[page] || titulos.students;

  return (
    <>
      <PageTitle title={info.title} description={info.desc}>
        <Badge tone="blue" icon="building">
          Portal institucional
        </Badge>
      </PageTitle>
      <div className="card" style={{ padding: "32px", textAlign: "center" }}>
        <h3>Módulo institucional listo</h3>
        <p style={{ margin: "8px 0 20px" }}>
          Gestiona las solicitudes entrantes desde la bandeja principal.
        </p>
        <Button onClick={() => navigate("inbox")}>Ir a solicitudes</Button>
      </div>
    </>
  );
}