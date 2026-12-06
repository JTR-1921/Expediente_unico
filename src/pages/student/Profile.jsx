import { useApp } from "../../context/AppContext";
import { obtenerIniciales } from "../../utils/formato";
import { Badge, Button, Icon, PageTitle } from "../../components/ui";

export default function Profile() {
  const { usuario, navigate, portal, changePortal, cerrarSesion } = useApp();

  const avatarVisible =
    portal === "guardian"
      ? "TL"
      : portal === "institution"
        ? "IN"
        : obtenerIniciales(usuario?.nombre);

  const nombreVisible =
    portal === "guardian"
      ? "Tutor Legal"
      : portal === "institution"
        ? "Registro Académico"
        : usuario?.nombre || "Usuario";

  return (
    <>
      <PageTitle
        title="Tu espacio, a tu manera"
        description="Tus datos y tu seguridad, siempre a la mano."
      />
      <div className="profile-layout">
        <div className="card profile-card">
          <span className="profile-large-avatar">{avatarVisible}</span>
          <h2>{nombreVisible}</h2>
          <p>
            {portal === "student"
              ? usuario?.identificador_unico || "Sin asignar"
              : portal === "guardian"
                ? "Tutor legal verificado"
                : "Administrador institucional"}
          </p>
          <Badge>Identidad verificada</Badge>
          <dl className="detail-list">
            <div>
              <dt>Correo electrónico</dt>
              <dd>{usuario?.correo || "Sin correo registrado"}</dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>{usuario?.telefono || "Sin teléfono registrado"}</dd>
            </div>
            <div>
              <dt>Documento</dt>
              <dd>
                {usuario?.tipo_documento
                  ? `${usuario.tipo_documento}: ${usuario.numero_documento}`
                  : "República Dominicana"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="profile-options">
          <div className="card">
            <h2>Privacidad y seguridad</h2>
            {[
              { label: "Accesos compartidos", icon: "lock", page: "access" },
              { label: "Solicitar rectificación", icon: "edit", page: "rectification" },
              { label: "Notificaciones", icon: "bell", page: "notifications" },
            ].map((o) => (
              <button
                type="button"
                className="profile-option"
                key={o.label}
                onClick={() => navigate(o.page)}
              >
                <Icon name={o.icon} />
                <span>{o.label}</span>
                <Icon name="chevron" size={16} />
              </button>
            ))}
          </div>

          <div className="card prototype-options">
            <h2>Sesión y portales</h2>
            <p>Cambia de vista o cierra sesión para registrar un nuevo usuario.</p>
            <Button variant="secondary" icon="building" onClick={() => changePortal("institution")}>
              Portal institucional
            </Button>
            <Button variant="secondary" icon="users" onClick={() => changePortal("guardian")}>
              Portal de tutor legal
            </Button>
            <Button variant="ghost" icon="qr" onClick={() => navigate("verify")}>
              Verificación pública por QR
            </Button>
            <Button variant="danger" icon="logout" onClick={cerrarSesion}>
              Cerrar sesión / Nuevo registro
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}