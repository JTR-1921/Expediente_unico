import { useApp } from "../context/AppContext";
import {
  NAV_ESTUDIANTE,
  NAV_INSTITUCION,
  NAV_TUTOR,
  obtenerIniciales,
} from "../utils/formato";
import { Icon, Logo } from "./ui";

export default function Sidebar() {
  const { usuario, page, navigate, portal, changePortal } = useApp();

  const items =
    portal === "institution"
      ? NAV_INSTITUCION
      : portal === "guardian"
        ? NAV_TUTOR
        : NAV_ESTUDIANTE;

  const nombreVisible =
    portal === "institution"
      ? "Registro Académico"
      : portal === "guardian"
        ? "Tutor Legal"
        : usuario?.nombre || "Usuario";

  const avatarVisible =
    portal === "institution"
      ? "IN"
      : portal === "guardian"
        ? "TL"
        : obtenerIniciales(usuario?.nombre);

  return (
    <aside className="sidebar">
      <button
        type="button"
        className="brand-button"
        onClick={() =>
          navigate(portal === "institution" ? "inbox" : portal === "guardian" ? "guardian" : "home")
        }
      >
        <Logo />
      </button>

      <div className="workspace-label">
        {portal === "institution"
          ? "PORTAL INSTITUCIONAL"
          : portal === "guardian"
            ? "PORTAL DEL TUTOR"
            : "TU ESPACIO ACADÉMICO"}
      </div>

      <nav className="side-nav">
        {items.map((item) => {
          const isActive =
            page === item.id ||
            (item.id === "credentials" && ["detail", "results", "trajectory"].includes(page)) ||
            (item.id === "requests" && ["new-request", "tracking"].includes(page)) ||
            (item.id === "share" && page === "access");

          return (
            <button
              type="button"
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {portal === "student" && (
        <>
          <div className="nav-divider" />
          <div className="workspace-label secondary-label">MI HISTORIA</div>
          <nav className="side-nav secondary-nav">
            <button
              type="button"
              onClick={() => navigate("trajectory")}
              className={`nav-item ${page === "trajectory" ? "sub-active" : ""}`}
            >
              <Icon name="cap" />
              Trayectoria académica
            </button>
            <button
              type="button"
              onClick={() => navigate("access")}
              className={`nav-item ${page === "access" ? "sub-active" : ""}`}
            >
              <Icon name="lock" />
              Accesos compartidos
            </button>
          </nav>
        </>
      )}

      <div className="sidebar-bottom">
        <div className="security-note">
          <span className="security-icon">
            <Icon name="shield" size={20} />
          </span>
          <strong>Tu esfuerzo está protegido</strong>
          <p>Solo tú decides con quién compartir tu historia.</p>
          <button type="button" onClick={() => navigate("access")}>
            Conoce tu privacidad <Icon name="arrow" size={14} />
          </button>
        </div>

        <label className="portal-select">
          <Icon name="globe" size={16} />
          <select
            aria-label="Cambiar de portal"
            value={portal}
            onChange={(e) => changePortal(e.target.value)}
          >
            <option value="student">Portal de estudiante</option>
            <option value="institution">Portal de institución</option>
            <option value="guardian">Portal de tutor legal</option>
          </select>
        </label>

        <button type="button" className="sidebar-profile" onClick={() => navigate("profile")}>
          <span className="avatar">{avatarVisible}</span>
          <span>
            <strong>{nombreVisible}</strong>
            <small>
              {portal === "institution"
                ? "Administrador institucional"
                : portal === "guardian"
                  ? "Tutor legal"
                  : "Cuenta de estudiante"}
            </small>
          </span>
          <Icon name="chevron" size={15} />
        </button>
      </div>
    </aside>
  );
}