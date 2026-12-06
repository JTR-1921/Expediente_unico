import { useApp } from "../../context/AppContext";
import { Button, PageTitle } from "../../components/ui";

export default function Notifications() {
  const { navigate } = useApp();

  return (
    <>
      <PageTitle
        title="Lo que pasa con tu historia"
        description="Novedades importantes, sin perderte de nada."
      />
      <div className="card" style={{ padding: "32px", textAlign: "center" }}>
        <h3>No tienes notificaciones pendientes</h3>
        <p style={{ margin: "8px 0 20px" }}>
          Aquí recibirás avisos cuando tus solicitudes cambien de estado o alguien consulte tu
          expediente.
        </p>
        <Button variant="secondary" onClick={() => navigate("home")}>
          Volver al inicio
        </Button>
      </div>
    </>
  );
}