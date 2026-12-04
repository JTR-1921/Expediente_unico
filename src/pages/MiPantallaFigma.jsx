import { Children, isValidElement, useEffect, useRef, useState, } from "react";
import QRCode from "qrcode";
import { crearSolicitud, obtenerSolicitudes } from "../services/solicitudesService";
import { registrarUsuario, obtenerUsuarioPorId } from "../services/usuariosService";


function designText(content) {
  return Children.toArray(content)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      return isValidElement(child)
        ? designText(child.props.children)
        : "";
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}


function Icon({
  name,
  size = 20,
  className = "",
}) {
  const paths = {
    home: (
      <>
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v12H5a3 3 0 0 1-3-3V6" />
        <path d="M21 12h-6v5h6zM17 14.5h.01" />
      </>
    ),
    file: (
      <>
        <path d="M14 2H5v20h14V7Z" />
        <path d="M14 2v6h5M8 12h8M8 16h6" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="m16 16 5 5" />
      </>
    ),
    chevron: <path d="m9 5 7 7-7 7" />,
    arrow: (
      <>
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    shield: (
      <>
        <path d="m12 2 8 3v6c0 5-8 11-8 11S4 16 4 11V5Z" />
        <path d="m8 11 3 3 5-5" />
      </>
    ),
    building: (
      <>
        <path d="M5 22V4l14-2v20M2 22h20M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 22v-4h4v4" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    alert: (
      <>
        <path d="m12 3 10 18H2Z" />
        <path d="M12 9v5m0 3h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    logout: (
      <>
        <path d="M10 3H3v18h7M8 12h13m-5-5 5 5-5 5" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01" />
      </>
    ),
    cap: (
      <>
        <path d="m2 8 10-5 10 5-10 5ZM6 10v7c4 3 8 3 12 0v-7M22 8v8" />
      </>
    ),
    book: (
      <>
        <path d="M12 5C8 2 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-2-10 1Zm0 0v16" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
      </>
    ),
    external: (
      <>
        <path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 2v6m10-6v6M3 11h18M7 15h2m4 0h2m-8 3h2" />
      </>
    ),
    dots: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    activity: <path d="M2 12h4l3-8 6 16 3-8h4" />,
    users: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3m0-18a4 4 0 0 1 0 8m4 10v-3a7 7 0 0 0-3-6" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h19M7 16v-5m5 5V6m5 10v-8" />
      </>
    ),
    folder: <path d="M3 5h7l2 3h9v13H3Z" />,
    link: (
      <>
        <path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 2 1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" />
      </>
    ),
    eye: (
      <>
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 5 10 8L22 5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    filter: (
      <>
        <path d="M3 6h18M6 12h12M9 18h6" />
        <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
      </>
    ),
    refresh: (
      <>
        <path d="M21 3v6h-6M3 21v-6h6" />
        <path d="M20 9A8 8 0 0 0 6 5L3 9m18 6-3 4A8 8 0 0 1 4 15" />
      </>
    ),
    edit: (
      <>
        <path d="m15 4 5 5M3 21l5-1L21 7l-5-5L3 15Z" />
      </>
    ),
    qr: (
      <>
        <path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h2v3h4v3h-6zM12 3v3m0 6h5m4 0v3M3 12h5m4 3v6" />
      </>
    ),
  };
  return (
    <svg
      data-name={`Icono / ${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}


function Badge({
  children,
  tone = "green",
  icon = "shield",
  small = false,
}) {
  return (
    <span
      data-name={`Insignia / ${designText(children)}`}
      className={`badge badge-${tone} ${small ? "badge-small" : ""}`}
    >
      <Icon name={icon} size={small ? 12 : 14} />
      {children}
    </span>
  );
}
function Button({
  children,
  onClick,
  variant = "primary",
  icon,
  type = "button",
  disabled = false,
  className = "",
}) {
  return (
    <button
      data-name={`Botón / ${designText(children) || "Acción"}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button button-${variant} ${className}`}
    >
      {icon && <Icon name={icon} size={17} />}
      {children}
    </button>
  );
}
function Field({ label, children, hint }) {
  return (
    <label data-name={`Campo / ${label}`} className="field">
      <span data-name={`Etiqueta / ${label}`}>{label}</span>
      {children}
      {hint && <small data-name="Campo de formulario / Texto auxiliar">{hint}</small>}
    </label>
  );
}
function Info({
  children,
  icon = "lock",
  tone = "blue",
}) {
  return (
    <div data-name="Aviso informativo / Grupo" className={`info info-${tone}`}>
      <Icon name={icon} size={19} />
      <div data-name="Aviso informativo / Grupo · 02">{children}</div>
    </div>
  );
}
function Logo({ light = false }) {
  return (
    <div data-name="Marca / Expediente único" className={`logo ${light ? "logo-light" : ""}`}>
      <span data-name="Marca / Símbolo de la marca" className="logo-symbol">
        <span data-name="Marca / Texto" />
        <span data-name="Marca / Texto · 02" />
        <span data-name="Marca / Texto · 03" />
      </span>
      <span data-name="Marca / Texto · Expediente único">
        Expediente único
        <span data-name="Marca / Texto · ." className="logo-dot">
          .
        </span>
      </span>
    </div>
  );
}
function SectionHeading({
  title,
  link,
  onClick,
  eyebrow,
}) {
  return (
    <div data-name={`Sección / ${title}`} className="section-heading">
      <div data-name="Encabezado de sección / Grupo">
        {eyebrow && (
          <p data-name="Encabezado de sección / Antetítulo" className="eyebrow">
            {eyebrow}
          </p>
        )}
        <h2 data-name="Encabezado de sección / Título de sección">{title}</h2>
      </div>
      {link && (
        <button
          data-name="Encabezado de sección / Enlace de texto"
          className="text-link"
          onClick={onClick}
        >
          {link}
          <Icon name="arrow" size={16} />
        </button>
      )}
    </div>
  );
}


const navItems = [
  { id: "home", label: "Inicio", icon: "home" },
  { id: "credentials", label: "Expediente", icon: "wallet" },
  { id: "requests", label: "Solicitudes", icon: "file" },
  { id: "share", label: "Compartir", icon: "share" },
  { id: "profile", label: "Perfil", icon: "user" },
];
const credentials = [
  {
    title: "Título de bachiller",
    subtitle: "Modalidad académica · 2022",
    institution: "Liceo Federico Henríquez y Carvajal",
    short: "MINERD",
    icon: "cap",
    tone: "lilac",
    badge: "Oficial verificado",
    badgeTone: "green",
    badgeIcon: "shield",
    date: "18 de agosto de 2022",
  },
  {
    title: "Certificado de estudios",
    subtitle: "Ingeniería de Sistemas y Computación",
    institution: "Pontificia Universidad Católica Madre y Maestra",
    short: "PUCMM",
    icon: "building",
    tone: "peach",
    badge: "Institucional",
    badgeTone: "blue",
    badgeIcon: "building",
    date: "14 de octubre de 2026",
  },
  {
    title: "Diseño de páginas web",
    subtitle: "Formación técnico profesional · 120 horas",
    institution: "Instituto Nacional de Formación Técnico Profesional",
    short: "INFOTEP",
    icon: "book",
    tone: "mint",
    badge: "Oficial verificado",
    badgeTone: "green",
    badgeIcon: "shield",
    date: "20 de junio de 2025",
  },
  {
    title: "Récord de notas",
    subtitle: "Período agosto - diciembre 2026",
    institution: "Pontificia Universidad Católica Madre y Maestra",
    short: "PUCMM",
    icon: "file",
    tone: "lilac",
    badge: "Pendiente de validación",
    badgeTone: "amber",
    badgeIcon: "clock",
    date: "20 de octubre de 2026",
  },
  {
    title: "Curso de inglés avanzado",
    subtitle: "Formación complementaria · 2025",
    institution: "Universidad Autónoma de Santo Domingo",
    short: "UASD",
    icon: "globe",
    tone: "peach",
    badge: "Personal",
    badgeTone: "gray",
    badgeIcon: "user",
    date: "8 de noviembre de 2025",
  },
];

function Sidebar({
  page,
  navigate,
  portal,
  onPortal,
  usuario,
}) {
  const institutional = [
    { id: "students", label: "Estudiantes", icon: "users" },
    { id: "inbox", label: "Solicitudes", icon: "file" },
    { id: "documents", label: "Documentos", icon: "folder" },
    { id: "imports", label: "Importaciones", icon: "upload" },
    { id: "reports", label: "Reportes", icon: "chart" },
  ];
  const guardian = [
    { id: "guardian", label: "Mis representados", icon: "users" },
    { id: "notifications", label: "Notificaciones", icon: "bell" },
    { id: "profile", label: "Mi perfil", icon: "user" },
  ];
  const items =
    portal === "institution" ? institutional : portal === "guardian" ? guardian : navItems;
  return (
    <aside data-name="Navegación lateral / Barra lateral" className="sidebar">
      <button
        data-name="Navegación lateral / Ir al inicio"
        className="brand-button"
        onClick={() =>
          navigate(portal === "institution" ? "inbox" : portal === "guardian" ? "guardian" : "home")
        }
      >
        <Logo />
      </button>
      <div data-name="Navegación lateral / Etiqueta del espacio" className="workspace-label">
        {portal === "institution"
          ? "PORTAL INSTITUCIONAL"
          : portal === "guardian"
            ? "PORTAL DEL TUTOR"
            : "TU ESPACIO ACADÉMICO"}
      </div>
      <nav data-name="Navegación lateral / Menú de navegación" className="side-nav">
        {items.map((item) => (
          <button
            data-name="Navegación lateral / Botón"
            key={item.id}
            onClick={() => navigate(item.id)}
            className={`nav-item ${page === item.id || (item.id === "credentials" && ["detail", "results", "trajectory"].includes(page)) || (item.id === "requests" && ["new-request", "tracking"].includes(page)) || (item.id === "share" && page === "access") ? "active" : ""}`}
          >
            <Icon name={item.icon} size={20} />
            <span data-name="Navegación lateral / Texto">{item.label}</span>
            
            {item.id === "inbox" && (
              <span data-name="Navegación lateral / Texto · 12" className="nav-count">
                12
              </span>
            )}
          </button>
        ))}
      </nav>
      {portal === "student" && (
        <>
          <div data-name="Navegación lateral / Separador del menú" className="nav-divider" />
          <div
            data-name="Navegación lateral / Grupo · MI HISTORIA"
            className="workspace-label secondary-label"
          >
            MI HISTORIA
          </div>
          <nav
            data-name="Navegación lateral / Menú de navegación · 02"
            className="side-nav secondary-nav"
          >
            <button
              data-name="Navegación lateral / Botón · Trayectoria académica"
              onClick={() => navigate("trajectory")}
              className={`nav-item ${page === "trajectory" ? "sub-active" : ""}`}
            >
              <Icon name="cap" />
              Trayectoria académica
            </button>
            <button
              data-name="Navegación lateral / Botón · Accesos compartidos"
              onClick={() => navigate("access")}
              className={`nav-item ${page === "access" ? "sub-active" : ""}`}
            >
              <Icon name="lock" />
              Accesos compartidos
            </button>
          </nav>
        </>
      )}
      <div data-name="Navegación lateral / Pie de navegación" className="sidebar-bottom">
        <div data-name="Navegación lateral / Tarjeta de privacidad" className="security-note">
          <span data-name="Navegación lateral / Icono de privacidad" className="security-icon">
            <Icon name="shield" size={20} />
          </span>
          <strong data-name="Navegación lateral / Texto destacado · Tu esfuerzo está protegido">
            Tu esfuerzo está protegido
          </strong>
          <p data-name="Navegación lateral / Descripción · Solo tú decides con quién compartir tu historia.">
            Solo tú decides con quién compartir tu historia.
          </p>
          <button
            data-name="Navegación lateral / Botón · Conoce tu privacidad"
            onClick={() => navigate("access")}
          >
            Conoce tu privacidad <Icon name="arrow" size={14} />
          </button>
        </div>
        <label data-name="Navegación lateral / Selector de portal" className="portal-select">
          <Icon name="globe" size={16} />
          <select
            data-name="Navegación lateral / Selector · Cambiar de portal"
            aria-label="Cambiar de portal"
            value={portal}
            onChange={(e) => onPortal(e.target.value)}
          >
            <option data-name="Navegación lateral / Opción · Portal de estudiante" value="student">
              Portal de estudiante
            </option>
            <option
              data-name="Navegación lateral / Opción · Portal de institución"
              value="institution"
            >
              Portal de institución
            </option>
            <option
              data-name="Navegación lateral / Opción · Portal de tutor legal"
              value="guardian"
            >
              Portal de tutor legal
            </option>
          </select>
        </label>
        <button
          data-name="Navegación lateral / Acceso al perfil"
          className="sidebar-profile"
          onClick={() => navigate("profile")}
        >
          <span data-name="Navegación lateral / Avatar" className="avatar">
            {portal === "institution" ? "PU" : portal === "guardian" ? "LF" : usuario?.nombre?.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase() || "US"}
          </span>
          <span data-name="Navegación lateral / Texto · 02">
            <strong data-name="Navegación lateral / Texto destacado">
              {portal === "institution"
                ? "Registro PUCMM"
                : portal === "guardian"
                  ? "Laura Fernández"
                  : usuario?.nombre || "Usuario"}
            </strong>
            <small data-name="Navegación lateral / Texto auxiliar">
              {portal === "institution"
                ? "Administrador institucional"
                : portal === "guardian"
                  ? "Tutora legal"
                  : "Cuenta de estudiante"}
            </small>
          </span>
          <Icon name="chevron" size={15} />
        </button>
      </div>
    </aside>
  );
}

function CredentialCard({ index, onClick }) {
  const c = credentials[index];
  return (
    <button
      data-name={`Credencial / ${c.title} / ${c.short}`}
      className="credential-card"
      onClick={onClick}
    >
      <div data-name="Tarjeta de credencial / Grupo" className={`credential-art art-${c.tone}`}>
        <div
          data-name="Tarjeta de credencial / Emisor de credencial"
          className="credential-art-top"
        >
          <span data-name="Tarjeta de credencial / Icono del emisor" className="issuer-icon">
            <Icon name={c.icon} size={23} />
          </span>
          <span data-name="Tarjeta de credencial / Texto">{c.short}</span>
          <Icon name="external" size={15} />
        </div>
        <div
          data-name="Tarjeta de credencial / Identificación documental"
          className="credential-art-bottom"
        >
          <span data-name="Tarjeta de credencial / Texto · DOCUMENTO ACADÉMICO">
            DOCUMENTO ACADÉMICO
          </span>
          <span data-name="Tarjeta de credencial / Sello de verificación" className="mini-seal">
            <Icon name="shield" size={18} />
          </span>
        </div>
        <div
          data-name="Tarjeta de credencial / Decoración de credencial"
          className="art-line art-line-one"
        />
        <div
          data-name="Tarjeta de credencial / Decoración de credencial · 02"
          className="art-line art-line-two"
        />
      </div>
      <div
        data-name="Tarjeta de credencial / Información de credencial"
        className="credential-info"
      >
        <h3 data-name="Tarjeta de credencial / Subtítulo">{c.title}</h3>
        <p data-name="Tarjeta de credencial / Descripción">{c.subtitle}</p>
        <div
          data-name="Tarjeta de credencial / Procedencia de credencial"
          className="credential-footer"
        >
          <Badge tone={c.badgeTone} icon={c.badgeIcon} small>
            {c.badge}
          </Badge>
          <Icon name="chevron" size={15} />
        </div>
      </div>
    </button>
  );
}

function Dashboard({
  navigate,
  onCredential,
  usuario,
}) {
  const [solicitudes, setSolicitudes] = useState([]);
  
  useEffect(() => {
  const obtenerSolicitudes()
    .then((datos) => setSolicitudes(datos))
    .catch(() => setSolicitudes([]));
  }, []);
  const activas = solicitudes.filter((s) => s.estado !== "Disponible");
  

  return (
    <>
      <div data-name="Inicio / Encabezado de pantalla" className="page-intro dashboard-intro">
        <div data-name="Inicio / Grupo">
          <div data-name="Inicio / Grupo · QUÉ BUENO VERTE DE NUEVO" className="hello-label">
            <span data-name="Inicio / Línea decorativa" className="greeting-line" />
            QUÉ BUENO VERTE DE NUEVO
          </div>
          <h1 data-name="Inicio / Título principal · Hola, usuario">
            Hola, {usuario?.nombre?.split(" ")[0] || "Bienvenido"}
            <span data-name="Inicio / Texto · ." className="heading-period">
              .
            </span>
          </h1>
          <p data-name="Inicio / Descripción · Tu historia académica, segura y siempre contigo.">
            Tu historia académica, segura y siempre contigo.
          </p>
        </div>
        <div data-name="Inicio / Acciones de pantalla" className="intro-actions">
          <span data-name="Inicio / Texto · 20 de octubre, 2026" className="today">
            <Icon name="calendar" size={15} />
            20 de octubre, 2026
          </span>
          <Button icon="plus" onClick={() => navigate("new-request")}>
            Nueva solicitud
          </Button>
        </div>
      </div>
      <div data-name="Inicio / Resumen académico" className="overview-grid">
        <div data-name="Inicio / Tarjeta de identidad académica" className="identity-card">
          <div data-name="Inicio / Órbita decorativa" className="identity-orbit orbit-one" />
          <div data-name="Inicio / Órbita decorativa · 02" className="identity-orbit orbit-two" />
          <div data-name="Inicio / Órbita decorativa · 03" className="identity-orbit orbit-three" />
          <div data-name="Inicio / Encabezado de identidad" className="identity-top">
            <span data-name="Inicio / Texto · MI IDENTIDAD ACADÉMICA">
              <Icon name="wallet" size={17} />
              MI IDENTIDAD ACADÉMICA
            </span>
            <span data-name="Inicio / Texto · e" className="identity-mini-logo">
              e<span data-name="Inicio / Texto · u">u</span>
            </span>
          </div>
          <div data-name="Inicio / Datos del estudiante" className="identity-person">
            <span data-name="Inicio / Texto · MF" className="identity-avatar">
              {usuario?.nombre ? usuario.nombre.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase() : "US"}
            </span>
            <div data-name="Inicio / Grupo · 02">
              <h2 data-name="Inicio / Título de sección · {usuario}">
                {usuario?.nombre || "Usuario"}
              </h2>
              <p data-name="Inicio / Descripción · Estudiante · República Dominicana">
                Estudiante · República Dominicana
              </p>
            </div>
          </div>
          <div data-name="Inicio / Identificador y validación" className="identity-bottom">
            <div data-name="Inicio / Grupo · 03">
              <span data-name="Inicio / Texto · IDENTIFICADOR ÚNICO">{usuario?.identificador_unico || "Sin asignar"}</span>
              <strong data-name="Inicio / Texto destacado · usuario?.identificador_unico || "Sin asignar>
                {usuario?.identificador_unico || "Sin asignar"} <Icon name="lock" size={12} />
              </strong>
            </div>
            <span data-name="Inicio / Texto · Identidad verificada" className="identity-verified">
              <Icon name="shield" size={14} />
              Identidad verificada
            </span>
          </div>
        </div>
        <div data-name="Inicio / Tarjeta de resumen" className="overview-summary card">
          <div data-name="Inicio / Encabezado del resumen" className="summary-heading">
            <h2 data-name="Inicio / Título de sección · Tu futuro toma forma">
              Tu futuro toma forma
            </h2>
            <span data-name="Inicio / Icono complementario" className="subtle-icon">
              <Icon name="activity" size={18} />
            </span>
          </div>
          <p data-name="Inicio / Descripción · Cada logro cuenta. Y aquí están los tuyos.">
            Cada logro cuenta. Y aquí están los tuyos.
          </p>
          <div data-name="Inicio / Indicadores académicos" className="stats-row">
            <button data-name="Inicio / Botón" onClick={() => navigate("credentials")}>
              <strong data-name="Inicio / Texto destacado">
                
                <span data-name="Inicio / Indicador de color" className="stat-dot green-dot" />
              </strong>
              <span data-name="Inicio / Texto · Credenciales">Credenciales</span>
            </button>
            <button data-name="Inicio / Botón · 02" onClick={() => navigate("requests")}>
              <strong data-name="Inicio / Texto destacado ">
                
                <span data-name="Inicio / Indicador de color " className="stat-dot amber-dot" />
              </strong>
              <span data-name="Inicio / Texto · Solicitudes activas">Solicitudes activas</span>
            </button>
            <button data-name="Inicio / Botón · 03" onClick={() => navigate("access")}>
              <strong data-name="Inicio / Texto destacado ">
                
                <span data-name="Inicio / Indicador de color · 03" className="stat-dot blue-dot" />
              </strong>
              <span data-name="Inicio / Texto · Accesos compartidos">Accesos compartidos</span>
            </button>
          </div>
          <div data-name="Inicio / Acciones rápidas" className="summary-actions">
            <button
              data-name="Inicio / Botón · Solicitar documento"
              onClick={() => navigate("new-request")}
            >
              <Icon name="plus" size={17} />
              Solicitar documento
              <Icon name="arrow" size={16} />
            </button>
            <button data-name="Inicio / Botón · Compartir" onClick={() => navigate("share")}>
              <Icon name="share" size={18} />
              Compartir
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </div>
      <section data-name="Inicio / Sección de credenciales" className="credentials-section">
        <SectionHeading
          title="Tu esfuerzo, hecho credencial"
          link="Ver mi expediente"
          onClick={() => navigate("credentials")}
        />
        <div data-name="Inicio / Listado de credenciales" className="credential-grid">
          {[0, 1, 2].map((i) => (
            <CredentialCard key={i} index={i} onClick={() => onCredential(i)} />
          ))}
        </div>
      </section>
      <div data-name="Inicio / Solicitudes y novedades" className="dashboard-lower">
        <section data-name="Inicio / Sección de solicitudes" className="requests-section">
          <SectionHeading
            title="Solicitudes en curso"
            link="Ver todas"
            onClick={() => navigate("requests")}
          />
          <div data-name="Inicio / Listado de solicitudes activas" className="card request-list">
            <button
              data-name="Inicio / Fila de solicitud"
              className="request-row"
              onClick={() => navigate("tracking")}
            >
              <span data-name="Inicio / Contenedor de icono" className="square-icon lilac-icon">
                <Icon name="file" size={20} />
              </span>
              <span data-name="Inicio / Descripción de solicitud" className="request-description">
                <strong data-name="Inicio / Texto destacado · Récord de notas">
                  Récord de notas
                </strong>
                <small data-name="Inicio / Texto auxiliar · PUCMM SF-2026-00418">
                  PUCMM <span data-name="Inicio / Texto · ·">·</span> SF-2026-00418
                </small>
              </span>
              <span data-name="Inicio / Estado de solicitud" className="request-status">
                <Badge tone="amber" icon="clock" small>
                  En revisión
                </Badge>
                <small data-name="Inicio / Texto auxiliar · Actualizado hoy">Actualizado hoy</small>
              </span>
              <Icon name="chevron" size={16} />
            </button>
            <button
              data-name="Inicio / Fila de solicitud · 02"
              className="request-row"
              onClick={() => navigate("tracking")}
            >
              <span data-name="Inicio / Contenedor de icono · 02" className="square-icon blue-icon">
                <Icon name="cap" size={21} />
              </span>
              <span
                data-name="Inicio / Descripción de solicitud · 02"
                className="request-description"
              >
                <strong data-name="Inicio / Texto destacado · Certificado de estudios">
                  Certificado de estudios
                </strong>
                <small data-name="Inicio / Texto auxiliar · UASD SF-2026-00396">
                  UASD <span data-name="Inicio / Texto · · · 02">·</span> SF-2026-00396
                </small>
              </span>
              <span data-name="Inicio / Estado de solicitud · 02" className="request-status">
                <Badge tone="blue" icon="file" small>
                  Asignada
                </Badge>
                <small data-name="Inicio / Texto auxiliar · 19 oct. 2026">19 oct. 2026</small>
              </span>
              <Icon name="chevron" size={16} />
            </button>
            <div data-name="Inicio / Aviso de seguimiento" className="request-note">
              <Icon name="clock" size={14} />
              <span data-name="Inicio / Texto · Te avisaremos cuando tus documentos estén listos.">
                Te avisaremos cuando tus documentos estén listos.
              </span>
            </div>
          </div>
        </section>
        <section data-name="Inicio / Sección de actividad reciente" className="activity-section">
          <SectionHeading
            title="Lo más reciente"
            link="Ver todo"
            onClick={() => navigate("notifications")}
          />
          <div data-name="Inicio / Tarjeta de novedades" className="card activity-card">
            <button
              data-name="Inicio / Notificación reciente"
              className="activity-item"
              onClick={() => onCredential(1)}
            >
              <span data-name="Inicio / Icono de actividad" className="activity-dot green-activity">
                <Icon name="shield" size={16} />
              </span>
              <span data-name="Inicio / Texto">
                <strong data-name="Inicio / Texto destacado · Un nuevo logro en tu billetera">
                  Un nuevo logro en tu billetera
                </strong>
                <p data-name="Inicio / Descripción · PUCMM agregó tu certificado de estudios.">
                  PUCMM agregó tu certificado de estudios.
                </p>
                <small data-name="Inicio / Texto auxiliar · Hace 2 horas">Hace 2 horas</small>
              </span>
            </button>
            <button
              data-name="Inicio / Notificación reciente · 02"
              className="activity-item"
              onClick={() => navigate("access")}
            >
              <span
                data-name="Inicio / Icono de actividad · 02"
                className="activity-dot blue-activity"
              >
                <Icon name="eye" size={16} />
              </span>
              <span data-name="Inicio / Texto · 02">
                <strong data-name="Inicio / Texto destacado · Tu expediente abrió una puerta">
                  Tu expediente abrió una puerta
                </strong>
                <p data-name="Inicio / Descripción · Admisiones PUCMM consultó tus documentos.">
                  Admisiones PUCMM consultó tus documentos.
                </p>
                <small data-name="Inicio / Texto auxiliar · Ayer, 10:42 a. m.">
                  Ayer, 10:42 a. m.
                </small>
              </span>
            </button>
          </div>
        </section>
      </div>
      <div
        data-name="Inicio / Grupo · Tus datos son tuyos. Cifrados, verificados y bajo tu control."
        className="dashboard-footnote"
      >
        <Icon name="lock" size={13} />
        Tus datos son tuyos. Cifrados, verificados y bajo tu control.
        <span data-name="Inicio / Texto · Expediente único · Hecho para tu futuro.">
          Expediente único · Hecho para tu futuro.
        </span>
      </div>
    </>
  );
}

function PageTitle({
  title,
  description,
  back,
  children,
}) {
  return (
    <div data-name={`Encabezado / ${title}`} className="page-intro">
      <div data-name="Encabezado de pantalla / Grupo">
        {back && (
          <button
            data-name="Encabezado de pantalla / Botón · Volver"
            className="back-link"
            onClick={back}
          >
            <Icon name="arrow" size={15} />
            Volver
          </button>
        )}
        <h1 data-name="Encabezado de pantalla / Título principal">{title}</h1>
        {description && <p data-name="Encabezado de pantalla / Descripción">{description}</p>}
      </div>
      {children && (
        <div data-name="Encabezado de pantalla / Acciones de pantalla" className="intro-actions">
          {children}
        </div>
      )}
    </div>
  );
}
function RecordTabs({ page, navigate }) {
  return (
    <div data-name="Pestañas del expediente / Pestañas" className="tabs">
      {[
        { id: "credentials", label: "Credenciales", icon: "wallet" },
        { id: "trajectory", label: "Trayectoria", icon: "cap" },
        { id: "results", label: "Resultados", icon: "chart" },
      ].map((t) => (
        <button
          data-name="Pestañas del expediente / Botón"
          key={t.id}
          className={page === t.id ? "selected" : ""}
          onClick={() => navigate(t.id)}
        >
          <Icon name={t.icon} size={17} />
          {t.label}
        </button>
      ))}
    </div>
  );
}
function Records({
  page,
  navigate,
  onCredential,
  initialQuery = "",
}) {
  const [filter, setFilter] = useState(initialQuery);
  const [provenance, setProvenance] = useState("Todos los documentos");
  const timeline = [
    {
      level: "Primaria",
      name: "Educación básica",
      institution: "Colegio Santa Teresa",
      period: "2010 - 2018",
      status: "Graduada",
    },
    {
      level: "Secundaria",
      name: "Bachillerato · Modalidad académica",
      institution: "Liceo Federico Henríquez y Carvajal",
      period: "2018 - 2022",
      status: "Graduada",
    },
    {
      level: "Técnico",
      name: "Diseño de páginas web",
      institution: "INFOTEP",
      period: "Enero - junio 2025",
      status: "Graduada",
    },
    {
      level: "Grado",
      name: "Ingeniería de Sistemas y Computación",
      institution: "PUCMM · Campus Santo Tomás de Aquino",
      period: "2022 - Actualidad",
      status: "En curso",
    },
    {
      level: "Posgrado",
      name: "El próximo capítulo lo escribes tú",
      institution: "Aún no hay registros",
      period: "",
      status: "Sin registros",
    },
    {
      level: "Cursos",
      name: "Inglés avanzado",
      institution: "UASD · Educación continua",
      period: "2025",
      status: "Completado",
    },
  ];
  const grades = [
    ["ISC-201", "Programación orientada a objetos", "95", "4"],
    ["MAT-211", "Cálculo diferencial", "89", "4"],
    ["ISC-215", "Bases de datos I", "97", "3"],
    ["HUM-102", "Ética profesional", "93", "2"],
    ["ING-203", "Inglés técnico", "90", "3"],
    ["ISC-225", "Redes de computadoras", "92", "3"],
  ];
  return (
    <>
      <PageTitle
        title="Mi expediente"
        description="Una historia de esfuerzo. Un lugar para todos tus logros."
      >
        <Badge>Identidad verificada</Badge>
      </PageTitle>
      <RecordTabs page={page} navigate={navigate} />
      {page === "credentials" && (
        <>
          <div data-name="Expediente académico / Barra de herramientas" className="toolbar">
            <div data-name="Expediente académico / Campo de búsqueda" className="input-search">
              <Icon name="search" size={17} />
              <input
                data-name="Expediente académico / Campo · Buscar credenciales"
                aria-label="Buscar credenciales"
                placeholder="Buscar por documento o institución"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
            <select
              data-name="Expediente académico / Selector · Filtrar por procedencia"
              aria-label="Filtrar por procedencia"
              value={provenance}
              onChange={(e) => setProvenance(e.target.value)}
            >
              <option data-name="Expediente académico / Opción · Todos los documentos">
                Todos los documentos
              </option>
              <option data-name="Expediente académico / Opción · Oficial verificado">
                Oficial verificado
              </option>
              <option data-name="Expediente académico / Opción · Institucional">
                Institucional
              </option>
              <option data-name="Expediente académico / Opción · Pendiente de validación">
                Pendiente de validación
              </option>
              <option data-name="Expediente académico / Opción · Personal">Personal</option>
            </select>
          </div>
          <div
            data-name="Expediente académico / Listado de credenciales"
            className="credential-grid full-credentials"
          >
            {credentials
              .map((c, i) => ({ c, i }))
              .filter(
                ({ c }) =>
                  `${c.title} ${c.short} ${c.institution}`
                    .toLowerCase()
                    .includes(filter.toLowerCase()) &&
                  (provenance === "Todos los documentos" || provenance === c.badge),
              )
              .map(({ i }) => (
                <CredentialCard key={i} index={i} onClick={() => onCredential(i)} />
              ))}
          </div>
          <Info icon="shield">
            La procedencia de cada documento siempre está visible. Solo las instituciones
            autorizadas pueden emitir credenciales oficiales.
          </Info>
        </>
      )}
      {page === "trajectory" && (
        <div data-name="Expediente / Tarjeta de trayectoria" className="card timeline-card">
          <SectionHeading title="Cada etapa es parte de ti" />
          <div
            data-name="Expediente académico / Línea de trayectoria"
            className="academic-timeline"
          >
            {timeline.map((t, i) => (
              <div
                data-name="Expediente académico / Grupo"
                className={`academic-event ${t.status === "Sin registros" ? "muted-event" : ""}`}
                key={t.level}
              >
                <div
                  data-name="Expediente académico / Grupo · 02"
                  className={`timeline-node ${i === 3 ? "current-node" : ""}`}
                >
                  <Icon
                    name={i === 3 ? "book" : t.status === "Sin registros" ? "plus" : "check"}
                    size={17}
                  />
                </div>
                <div
                  data-name="Expediente académico / Etapa académica"
                  className="academic-event-body"
                >
                  <span data-name="Expediente académico / Antetítulo" className="eyebrow">
                    {t.level}
                  </span>
                  <h3 data-name="Expediente académico / Subtítulo">{t.name}</h3>
                  <p data-name="Expediente académico / Descripción">{t.institution}</p>
                  <small data-name="Expediente académico / Texto auxiliar">{t.period}</small>
                </div>
                <Badge
                  tone={
                    t.status === "En curso"
                      ? "blue"
                      : t.status === "Sin registros"
                        ? "gray"
                        : "green"
                  }
                  icon={
                    t.status === "En curso"
                      ? "clock"
                      : t.status === "Sin registros"
                        ? "clock"
                        : "check"
                  }
                >
                  {t.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
      {page === "results" && (
        <>
          <div data-name="Expediente académico / Resumen de resultados" className="result-summary">
            <div data-name="Expediente académico / Tarjeta · 02" className="card">
              <span data-name="Expediente académico / Texto · Índice académico">
                Índice académico
              </span>
              <strong data-name="Expediente académico / Texto destacado · 3.8">
                3.8 <small data-name="Expediente académico / Texto auxiliar · / 4.0">/ 4.0</small>
              </strong>
              <Badge icon="check">Excelente desempeño</Badge>
            </div>
            <div data-name="Expediente académico / Tarjeta · 03" className="card">
              <span data-name="Expediente académico / Texto · Créditos aprobados">
                Créditos aprobados
              </span>
              <strong data-name="Expediente académico / Texto destacado · 128">
                128 <small data-name="Expediente académico / Texto auxiliar · / 196">/ 196</small>
              </strong>
              <div data-name="Expediente académico / Barra de progreso" className="progress-track">
                <span data-name="Expediente académico / Texto" style={{ width: "65%" }} />
              </div>
            </div>
            <div data-name="Expediente académico / Tarjeta · 04" className="card">
              <span data-name="Expediente académico / Texto · Período académico">
                Período académico
              </span>
              <strong
                data-name="Expediente académico / Texto destacado · Agosto – diciembre"
                className="period-value"
              >
                Agosto – diciembre
              </strong>
              <small data-name="Expediente académico / Texto auxiliar · 2026 · PUCMM">
                2026 · PUCMM
              </small>
            </div>
          </div>
          <div data-name="Tabla / Contenedor" className="card table-card">
            <div data-name="Expediente académico / Encabezado de tabla" className="table-header">
              <h2 data-name="Expediente académico / Título de sección · Resultados académicos">
                Resultados académicos
              </h2>
              <Badge tone="blue" icon="building">
                Institucional
              </Badge>
            </div>
            <div data-name="Expediente académico / Tabla desplazable" className="table-scroll">
              <table data-name="Expediente académico / Tabla">
                <thead data-name="Expediente académico / Encabezado de tabla · 02">
                  <tr data-name="Expediente académico / Fila">
                    <th data-name="Expediente académico / Columna · Asignatura">Asignatura</th>
                    <th data-name="Expediente académico / Columna · Calificación">Calificación</th>
                    <th data-name="Expediente académico / Columna · Escala">Escala</th>
                    <th data-name="Expediente académico / Columna · Créditos">Créditos</th>
                    <th data-name="Expediente académico / Columna · Estado">Estado</th>
                  </tr>
                </thead>
                <tbody data-name="Expediente académico / Cuerpo de tabla">
                  {grades.map((g) => (
                    <tr data-name="Expediente académico / Fila · 02" key={g[0]}>
                      <td data-name="Expediente académico / Celda">
                        <strong data-name="Expediente académico / Texto destacado">{g[1]}</strong>
                        <small data-name="Expediente académico / Texto auxiliar · 02">{g[0]}</small>
                      </td>
                      <td data-name="Expediente académico / Celda · 02">
                        <strong data-name="Expediente académico / Calificación" className="grade">
                          {g[2]}
                        </strong>
                      </td>
                      <td data-name="Expediente académico / Celda · 0 – 100">0 – 100</td>
                      <td data-name="Expediente académico / Celda · 03">{g[3]}</td>
                      <td data-name="Expediente académico / Celda · 04">
                        <Badge icon="check" small>
                          Aprobada
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Info icon="edit">
            ¿Ves un dato que no está correcto?{" "}
            <button
              data-name="Expediente académico / Botón · Solicita una rectificación"
              className="inline-link"
              onClick={() => navigate("rectification")}
            >
              Solicita una rectificación
            </button>{" "}
            a la institución emisora.
          </Info>
        </>
      )}
    </>
  );
}

function QR({ onClick }) {
  const [image, setImage] = useState("");
  useEffect(() => {
    let active = true;
    const url = new URL(window.location.href);
    url.search = "?verificar=valido";
    QRCode.toDataURL(url.toString(), {
      width: 256,
      margin: 1,
      color: { dark: "#172143", light: "#ffffff" },
    })
      .then((data) => {
        if (active) setImage(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return (
    <button
      data-name="Código QR / Botón · Abrir verificación pública del documento"
      className="qr-code"
      aria-label="Abrir verificación pública del documento"
      onClick={onClick}
    >
      {image ? (
        <img
          data-name="Código QR / Imagen · Código QR de verificación del documento de demostración"
          src={image}
          width={103}
          height={103}
          alt="Código QR de verificación del documento de demostración"
        />
      ) : (
        <Icon name="qr" size={64} />
      )}
    </button>
  );
}
function CredentialDetail({
  index,
  navigate,
  notify,
}) {
  const c = credentials[index];
  const download = () => {
    const contents = `EXPEDIENTE ÚNICO — COPIA DE DEMOSTRACIÓN\n\n${c.title}\nMaría Fernández\n${c.institution}\nFecha de emisión: ${c.date}\nSF-2026-4F2A\n\nEste archivo pertenece a un prototipo y no tiene validez académica.`;
    const url = URL.createObjectURL(new Blob([contents], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "credencial-demostracion.txt";
    a.click();
    URL.revokeObjectURL(url);
    notify("Se descargó una copia de demostración.");
  };
  return (
    <>
      <PageTitle
        title={c.title}
        description={`${c.short} · Emitido el ${c.date}`}
        back={() => navigate("credentials")}
      >
        <Button icon="share" onClick={() => navigate("share")}>
          Compartir credencial
        </Button>
      </PageTitle>
      <div data-name="Detalle de credencial / Detalle documental" className="detail-layout">
        <div
          data-name="Detalle de credencial / Contenedor de vista previa"
          className="document-surround"
        >
          <div data-name="Detalle de credencial / Documento académico" className="document-paper">
            <div data-name="Detalle de credencial / Sello institucional" className="document-seal">
              <Icon name={c.icon} size={40} />
            </div>
            <span data-name="Detalle de credencial / Antetítulo" className="eyebrow">
              {c.short}
            </span>
            <h2 data-name="Detalle de credencial / Título de sección">{c.institution}</h2>
            <div
              data-name="Detalle de credencial / Separador del documento"
              className="document-rule"
            />
            <p data-name="Detalle de credencial / Descripción · Por cuanto ha cumplido satisfactoriamente con todos los requisitos académicos, se otorga a">
              Por cuanto ha cumplido satisfactoriamente
              <br data-name="Detalle de credencial / Elemento" />
              con todos los requisitos académicos, se otorga a
            </p>
            <h1 data-name="Detalle de credencial / Título principal · María Fernández">
              María Fernández
            </h1>
            <p data-name="Detalle de credencial / Descripción · el presente">el presente</p>
            <h2 data-name="Detalle de credencial / Título del documento" className="document-title">
              {c.title}
            </h2>
            <p data-name="Detalle de credencial / Descripción">{c.subtitle}</p>
            <div
              data-name="Detalle de credencial / Firmas digitales"
              className="document-signatures"
            >
              <span data-name="Detalle de credencial / Texto">
                <i data-name="Detalle de credencial / Decoración · Dirección académica">
                  Dirección académica
                </i>
                <small data-name="Detalle de credencial / Texto auxiliar · Firma digital verificada">
                  Firma digital verificada
                </small>
              </span>
              <span data-name="Detalle de credencial / Texto · 02">
                <i data-name="Detalle de credencial / Decoración · Registro institucional">
                  Registro institucional
                </i>
                <small data-name="Detalle de credencial / Texto auxiliar">{c.date}</small>
              </span>
            </div>
            <div
              data-name="Detalle de credencial / Grupo · VISTA PREVIA · DOCUMENTO DE DEMOSTRACIÓN"
              className="document-mark"
            >
              VISTA PREVIA · DOCUMENTO DE DEMOSTRACIÓN
            </div>
          </div>
          <button
            data-name="Detalle de credencial / Botón · Descargar copia de demostración"
            className="text-link"
            onClick={download}
          >
            <Icon name="download" size={16} />
            Descargar copia de demostración
          </button>
        </div>
        <div
          data-name="Detalle de credencial / Información complementaria"
          className="detail-aside"
        >
          <div data-name="Detalle de credencial / Tarjeta" className="card">
            <h2 data-name="Detalle de credencial / Título de sección · Confianza que puedes verificar">
              Confianza que puedes verificar
            </h2>
            <Badge tone={c.badgeTone} icon={c.badgeIcon}>
              {c.badge}
            </Badge>
            <div
              data-name="Detalle de credencial / Panel de verificación QR"
              className="verification-qr"
            >
              <QR onClick={() => navigate("verify")} />
              <p data-name="Detalle de credencial / Descripción · Consulta la autenticidad de esta credencial.">
                Consulta la autenticidad
                <br data-name="Detalle de credencial / Elemento · 02" />
                de esta credencial.
              </p>
              <button
                data-name="Detalle de credencial / Botón · Verificación pública"
                className="text-link"
                onClick={() => navigate("verify")}
              >
                Verificación pública
                <Icon name="external" size={14} />
              </button>
            </div>
            <dl data-name="Detalle de credencial / Lista de detalles" className="detail-list">
              <div data-name="Detalle de credencial / Grupo">
                <dt data-name="Detalle de credencial / Nombre del dato · Emitido a">Emitido a</dt>
                <dd data-name="Detalle de credencial / Valor del dato · María Fernández">
                  María Fernández
                </dd>
              </div>
              <div data-name="Detalle de credencial / Grupo · 02">
                <dt data-name="Detalle de credencial / Nombre del dato · Identificador">
                  Identificador
                </dt>
                <dd data-name="Detalle de credencial / Valor del dato · SF-••••-4F2A">
                  SF-••••-4F2A
                </dd>
              </div>
              <div data-name="Detalle de credencial / Grupo · 03">
                <dt data-name="Detalle de credencial / Nombre del dato · Huella SHA-256">
                  Huella SHA-256
                </dt>
                <dd
                  data-name="Detalle de credencial / Valor del dato · a8f3c29e…b7410d62"
                  className="mono"
                >
                  a8f3c29e…b7410d62 <Icon name="lock" size={12} />
                </dd>
              </div>
            </dl>
          </div>
          <div data-name="Detalle de credencial / Tarjeta · 02" className="card">
            <h2 data-name="Detalle de credencial / Título de sección · Historial de versiones">
              Historial de versiones
            </h2>
            <div data-name="Detalle de credencial / Versión del documento" className="version-item">
              <span data-name="Detalle de credencial / Indicador de versión" className="tiny-dot" />
              <div data-name="Detalle de credencial / Grupo · 04">
                <strong data-name="Detalle de credencial / Texto destacado · Versión 1.0 · Original">
                  Versión 1.0 · Original
                </strong>
                <p data-name="Detalle de credencial / Descripción · 02">{c.date}</p>
                <Badge small icon="check">
                  Versión vigente
                </Badge>
              </div>
            </div>
          </div>
          <button
            data-name="Detalle de credencial / Botón · Solicitar rectificación"
            className="text-link"
            onClick={() => navigate("rectification")}
          >
            <Icon name="edit" size={15} />
            Solicitar rectificación
          </button>
        </div>
      </div>
    </>
  );
}

function Stepper({ labels, current }) {
  return (
    <div data-name="Indicador de pasos / Indicador de pasos" className="wizard-stepper">
      {labels.map((s, i) => (
        <div
          data-name={`Paso / ${i + 1} / ${s}`}
          className={`wizard-step ${i <= current ? "step-active" : ""}`}
          key={s}
        >
          <span data-name="Indicador de pasos / Texto">
            {i < current ? <Icon name="check" size={15} /> : i + 1}
          </span>
          <small data-name="Indicador de pasos / Texto auxiliar">{s}</small>
          {i < labels.length - 1 && <i data-name="Indicador de pasos / Decoración" />}
        </div>
      ))}
    </div>
  );
}
function Success({
  title,
  description,
  children,
}) {
  return (
    <div data-name="Confirmación / Tarjeta de éxito" className="card success-card">
      <span data-name="Confirmación exitosa / Icono de éxito" className="success-symbol">
        <Icon name="check" size={35} />
      </span>
      <p
        data-name="Confirmación exitosa / Descripción · UN PASO MÁS HACIA TU FUTURO"
        className="eyebrow"
      >
        UN PASO MÁS HACIA TU FUTURO
      </p>
      <h1 data-name="Confirmación exitosa / Título principal">{title}</h1>
      <p data-name="Confirmación exitosa / Descripción">{description}</p>
      {children}
    </div>
  );
}
function NewRequest({ navigate, usuario, institucion }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("Récord de notas");
  const [institution, setInstitution] = useState(institucion);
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
        solicitante: usuario?.nombre || "Usuario"
      });
      setSolicitudCreada(creada);
      setStep(4);
    } catch (err) {
      alert("No se pudo guardar la solicitud: " + err.message);
    } finally {
      setGuardando(false);
    }
  };

  if (step === 4)
    return (
      <div data-name="Nueva solicitud / Área del formulario" className="narrow-page">
        <Success
          title="¡Tu solicitud va en camino!"
          description="La institución recibió tu solicitud. Te acompañaremos en cada paso."
        >
          <div data-name="Nueva solicitud / Referencia del trámite" className="reference-box">
            <span data-name="Nueva solicitud / Texto · NÚMERO DE REFERENCIA">
              NÚMERO DE REFERENCIA
            </span>
            <strong data-name="Nueva solicitud / Texto destacado · SF-2026-00418">
              {solicitudCreada?.referencia}
            </strong>
          </div>
          <dl data-name="Nueva solicitud / Lista de detalles" className="detail-list">
            <div data-name="Nueva solicitud / Grupo">
              <dt data-name="Nueva solicitud / Nombre del dato · Servicio">Servicio</dt>
              <dd data-name="Nueva solicitud / Valor del dato">{service}</dd>
            </div>
            <div data-name="Nueva solicitud / Grupo · 02">
              <dt data-name="Nueva solicitud / Nombre del dato · Institución">Institución</dt>
              <dd data-name="Nueva solicitud / Valor del dato · 02">{institution}</dd>
            </div>
            <div data-name="Nueva solicitud / Grupo · 03">
              <dt data-name="Nueva solicitud / Nombre del dato · Tiempo estimado">
                Tiempo estimado
              </dt>
              <dd data-name="Nueva solicitud / Valor del dato · 5 días laborables">
                5 días laborables
              </dd>
            </div>
          </dl>
          <Button icon="activity" onClick={() => navigate("tracking")}>
            Dar seguimiento a mi solicitud
          </Button>
          <Button variant="ghost" onClick={() => navigate("home")}>
            Volver al inicio
          </Button>
        </Success>
      </div>
    );
  return (
    <>
      <PageTitle
        title="Nueva solicitud"
        description="Tus documentos, directo de la institución a tu billetera."
        back={() => navigate("requests")}
      />
      <div data-name="Nueva solicitud / Área del formulario · 02" className="narrow-page">
        <Stepper labels={["Servicio", "Institución", "Requisitos", "Confirmar"]} current={step} />
        <form
          data-name="Formulario / Tarjeta del asistente"
          className="card wizard-card"
          onSubmit={manejarContinuar}
        >
          <span data-name="Nueva solicitud / Texto · PASO DE 4" className="eyebrow">
            PASO {step + 1} DE 4
          </span>
          {step === 0 && (
            <>
              <h2 data-name="Nueva solicitud / Título de sección · ¿Qué documento necesitas?">
                ¿Qué documento necesitas?
              </h2>
              <p data-name="Nueva solicitud / Descripción · Selecciona el servicio que quieres solicitar.">
                Selecciona el servicio que quieres solicitar.
              </p>
              <div data-name="Nueva solicitud / Opciones de servicio" className="choice-list">
                {["Récord de notas", "Certificado de estudios", "Título"].map((s, i) => (
                  <label
                    data-name="Nueva solicitud / Etiqueta"
                    className={`choice-card ${service === s ? "choice-selected" : ""}`}
                    key={s}
                  >
                    <span
                      data-name="Nueva solicitud / Contenedor de icono"
                      className="square-icon lilac-icon"
                    >
                      <Icon name={i === 2 ? "cap" : "file"} size={22} />
                    </span>
                    <span data-name="Nueva solicitud / Texto">
                      <strong data-name="Nueva solicitud / Texto destacado">{s}</strong>
                      <small data-name="Nueva solicitud / Texto auxiliar">
                        {i === 0
                          ? "Asignaturas, calificaciones y créditos."
                          : i === 1
                            ? "Una constancia de tu formación académica."
                            : "El documento que acredita tu graduación."}
                      </small>
                    </span>
                    <input
                      data-name="Nueva solicitud / Campo"
                      type="radio"
                      name="service"
                      checked={service === s}
                      onChange={() => setService(s)}
                    />
                  </label>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2 data-name="Nueva solicitud / Título de sección · ¿A cuál institución?">
                ¿A cuál institución?
              </h2>
              <p data-name="Nueva solicitud / Descripción · Selecciona dónde realizaste tus estudios.">
                Selecciona dónde realizaste tus estudios.
              </p>
              <Field label="Institución">
                <select
                  data-name="Nueva solicitud / Selector · Institución"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                >
                  {["PUCMM", "UASD", "INFOTEP", "Liceo Federico Henríquez y Carvajal"].map((v) => (
                    <option data-name="Nueva solicitud / Opción · Institución" key={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Programa académico">
                <select
                  data-name="Nueva solicitud / Selector · Programa académico"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                >
                  <option data-name="Nueva solicitud / Opción · Programa académico">
                    Ingeniería de Sistemas y Computación
                  </option>
                  <option data-name="Nueva solicitud / Opción · Programa académico · 02">
                    Diseño de páginas web
                  </option>
                  <option data-name="Nueva solicitud / Opción · Programa académico · 03">
                    Bachillerato · Modalidad académica
                  </option>
                </select>
              </Field>
              <Info icon="building">
                Tu solicitud llegará al departamento de Registro de {institution}.
              </Info>
            </>
          )}
          {step === 2 && (
            <>
              <h2 data-name="Nueva solicitud / Título de sección · Todo lo que necesitas saber">
                Todo lo que necesitas saber
              </h2>
              <p data-name="Nueva solicitud / Descripción · Revisa los requisitos antes de continuar.">
                Revisa los requisitos antes de continuar.
              </p>
              <div data-name="Nueva solicitud / Lista de requisitos" className="requirements-list">
                <div data-name="Nueva solicitud / Grupo · 04">
                  <Icon name="check" />
                  <span data-name="Nueva solicitud / Texto · Identidad verificada">
                    Identidad verificada
                    <small data-name="Nueva solicitud / Texto auxiliar · Tu identidad ya está confirmada.">
                      Tu identidad ya está confirmada.
                    </small>
                  </span>
                  <Badge small>Verificada</Badge>
                </div>
                <div data-name="Nueva solicitud / Grupo · 05">
                  <Icon name="check" />
                  <span data-name="Nueva solicitud / Texto · Vinculación académica">
                    Vinculación académica
                    <small data-name="Nueva solicitud / Texto auxiliar · usuario?.nombre || Usuario} · {institution}">
                      {usuario?.nombre || "Usuario"} · {institution}
                    </small>
                  </span>
                  <Badge small icon="building" tone="blue">
                    Vinculada
                  </Badge>
                </div>
              </div>
              <div data-name="Nueva solicitud / Tarifa y tiempo estimado" className="fee-summary">
                <div data-name="Nueva solicitud / Grupo · 06">
                  <Icon name="wallet" />
                  <span data-name="Nueva solicitud / Texto · Tarifa del servicio">
                    Tarifa del servicio
                    <strong data-name="Nueva solicitud / Texto destacado · RD$ 500.00">
                      RD$ 500.00
                    </strong>
                  </span>
                </div>
                <div data-name="Nueva solicitud / Grupo · 07">
                  <Icon name="clock" />
                  <span data-name="Nueva solicitud / Texto · Tiempo estimado">
                    Tiempo estimado
                    <strong data-name="Nueva solicitud / Texto destacado · 5 días laborables">
                      5 días laborables
                    </strong>
                  </span>
                </div>
              </div>
              <Info icon="help">
                Este es un prototipo. No se realizarán cobros ni se enviará una solicitud real.
              </Info>
            </>
          )}
          {step === 3 && (
            <>
              <h2 data-name="Nueva solicitud / Título de sección · Revisa tu solicitud">
                Revisa tu solicitud
              </h2>
              <p data-name="Nueva solicitud / Descripción · Un último vistazo y estará lista.">
                Un último vistazo y estará lista.
              </p>
              <dl
                data-name="Nueva solicitud / Lista de detalles · 02"
                className="detail-list confirmation-details"
              >
                <div data-name="Nueva solicitud / Grupo · 08">
                  <dt data-name="Nueva solicitud / Nombre del dato · Solicitante">Solicitante</dt>
                  <dd data-name="Nueva solicitud / Valor del dato" > {usuario?.nombre || "Usuario"}
                    
                  </dd>
                </div>
                <div data-name="Nueva solicitud / Grupo · 09">
                  <dt data-name="Nueva solicitud / Nombre del dato · Servicio · 02">Servicio</dt>
                  <dd data-name="Nueva solicitud / Valor del dato · 03">{service}</dd>
                </div>
                <div data-name="Nueva solicitud / Grupo · 10">
                  <dt data-name="Nueva solicitud / Nombre del dato · Institución · 02">
                    Institución
                  </dt>
                  <dd data-name="Nueva solicitud / Valor del dato · 04">{institution}</dd>
                </div>
                <div data-name="Nueva solicitud / Grupo · 11">
                  <dt data-name="Nueva solicitud / Nombre del dato · Programa">Programa</dt>
                  <dd data-name="Nueva solicitud / Valor del dato ">{program}</dd>
                </div>
                <div data-name="Nueva solicitud / Grupo · 12">
                  <dt data-name="Nueva solicitud / Nombre del dato · Tiempo estimado · 02">
                    Tiempo estimado
                  </dt>
                  <dd data-name="Nueva solicitud / Valor del dato · 5 días laborables · 02">
                    5 días laborables
                  </dd>
                </div>
                <div data-name="Nueva solicitud / Grupo · 13">
                  <dt data-name="Nueva solicitud / Nombre del dato · Total del servicio">
                    Total del servicio
                  </dt>
                  <dd data-name="Nueva solicitud / Valor del dato · RD$ 500.00" className="total">
                    RD$ 500.00
                  </dd>
                </div>
              </dl>
              <label
                data-name="Nueva solicitud / Casilla de consentimiento"
                className="checkbox-label"
              >
                <input
                  data-name="Nueva solicitud / Campo · 02"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span data-name="Nueva solicitud / Texto · Confirmo que la información es correcta y autorizo el trámite de esta solicitud.">
                  Confirmo que la información es correcta y autorizo el trámite de esta solicitud.
                </span>
              </label>
            </>
          )}
          <div data-name="Nueva solicitud / Acciones del formulario" className="wizard-actions">
            <Button
              variant="secondary"
              onClick={() => (step > 0 ? setStep(step - 1) : navigate("requests"))}
            >
              {step ? "Anterior" : "Cancelar"}
            </Button>
            <Button type="submit" disabled={step === 3 && !agreed} loading={guardando}>
              {step === 3 ? "Confirmar solicitud" : "Continuar"}
              <Icon name="arrow" size={16} />
            </Button>
          </div>
        </form>
        <div
          data-name="Nueva solicitud / Grupo · Tu información está protegida en cada paso."
          className="secure-caption"
        >
          <Icon name="lock" size={13} />
          Tu información está protegida en cada paso.
        </div>
      </div>
    </>
  );
}
function Tracking({ navigate }) {
  const steps = [
    {
      title: "Presentada",
      text: "Recibimos tu solicitud correctamente.",
      date: "19 oct. 2026 · 9:15 a. m.",
    },
    {
      title: "Asignada",
      text: "Asignada al departamento de Registro de PUCMM.",
      date: "19 oct. 2026 · 11:30 a. m.",
    },
    {
      title: "En revisión",
      text: "Estamos validando tu historial académico.",
      date: "20 oct. 2026 · 8:45 a. m.",
    },
    { title: "Aprobada", text: "La institución aprobará tu documento.", date: "Pendiente" },
    { title: "Emitida", text: "Tu documento recibirá una firma institucional.", date: "Pendiente" },
    {
      title: "Disponible",
      text: "Aparecerá en tu billetera, listo para compartir.",
      date: "Pendiente",
    },
  ];
  return (
    <>
      <PageTitle
        title="Cada paso, a la vista"
        description="Sigue el recorrido de tu solicitud."
        back={() => navigate("requests")}
      />
      <div data-name="Seguimiento de solicitud / Área de seguimiento" className="tracking-layout">
        <div data-name="Seguimiento / Tarjeta de estados" className="card tracking-card">
          <div data-name="Seguimiento de solicitud / Encabezado de tabla" className="table-header">
            <div data-name="Seguimiento de solicitud / Grupo">
              <span
                data-name="Seguimiento de solicitud / Texto · SF-2026-00418"
                className="eyebrow"
              >
                SF-2026-00418
              </span>
              <h2 data-name="Seguimiento de solicitud / Título de sección · Récord de notas">
                Récord de notas
              </h2>
              <p data-name="Seguimiento de solicitud / Descripción · PUCMM · Ingeniería de Sistemas y Computación">
                PUCMM · Ingeniería de Sistemas y Computación
              </p>
            </div>
            <Badge tone="amber" icon="clock">
              En revisión
            </Badge>
          </div>
          <div
            data-name="Seguimiento de solicitud / Historial de estados"
            className="tracking-stepper"
          >
            {steps.map((s, i) => (
              <div
                data-name="Seguimiento de solicitud / Grupo · 02"
                className={`tracking-step ${i < 2 ? "complete" : i === 2 ? "in-progress" : ""}`}
                key={s.title}
              >
                <span
                  data-name="Seguimiento de solicitud / Indicador de estado"
                  className="track-node"
                >
                  <Icon name={i < 2 ? "check" : i === 2 ? "clock" : "lock"} size={17} />
                </span>
                <div data-name="Seguimiento de solicitud / Grupo · 03">
                  <h3 data-name="Seguimiento de solicitud / Subtítulo">{s.title}</h3>
                  <p data-name="Seguimiento de solicitud / Descripción">{s.text}</p>
                  <small data-name="Seguimiento de solicitud / Texto auxiliar">{s.date}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside
          data-name="Seguimiento de solicitud / Información complementaria"
          className="detail-aside"
        >
          <div data-name="Seguimiento de solicitud / Tarjeta · 02" className="card">
            <span
              data-name="Seguimiento de solicitud / Contenedor de icono"
              className="square-icon lilac-icon"
            >
              <Icon name="calendar" size={23} />
            </span>
            <h2 data-name="Seguimiento de solicitud / Título de sección · Un poco más cerca">
              Un poco más cerca
            </h2>
            <p data-name="Seguimiento de solicitud / Descripción · Tiempo estimado de entrega">
              Tiempo estimado de entrega
            </p>
            <strong
              data-name="Seguimiento de solicitud / Texto destacado · 26 de octubre de 2026"
              className="delivery-date"
            >
              26 de octubre de 2026
            </strong>
            <small data-name="Seguimiento de solicitud / Texto auxiliar · 5 días laborables desde tu solicitud.">
              5 días laborables desde tu solicitud.
            </small>
          </div>
          <div data-name="Seguimiento de solicitud / Tarjeta · 03" className="card">
            <h2 data-name="Seguimiento de solicitud / Título de sección · Notas de la institución">
              Notas de la institución
            </h2>
            <div
              data-name="Seguimiento de solicitud / Nota institucional"
              className="institution-note"
            >
              <p data-name="Seguimiento de solicitud / Descripción · Estamos validando las asignaturas de tu último período académico. Por el momento, no neces">
                Estamos validando las asignaturas de tu último período académico. Por el momento, no
                necesitas realizar ninguna acción.
              </p>
              <small data-name="Seguimiento de solicitud / Texto auxiliar · Departamento de Registro · 20 oct.">
                Departamento de Registro · 20 oct.
              </small>
            </div>
          </div>
          <Info icon="bell">Te notificaremos cada vez que cambie el estado de tu solicitud.</Info>
        </aside>
      </div>
    </>
  );
}
function Requests({ navigate }) {
  const [tab, setTab] = useState("Activas");
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerSolicitudes()
    .then((datos) => setSolicitudes(datos))
    .catch((err) => console.error("Error cargando solicitudes:", err))
    .finally(() => setCargando(false));
  }, []);
  const activas = solicitudes.filter((s) => s.estado !== "Disponible");
  const completadas = solicitudes.filter((s) => s.estado === "Disponible");
  const listaActual = tab === "Activas" ? activas : completadas;

  return (
    <>
      <PageTitle
        title="Mis solicitudes"
        description="Cada trámite, más simple. Cada avance, a tu alcance."
      >
        <Button icon="plus" onClick={() => navigate("new-request")}>
          Nueva solicitud
        </Button>
      </PageTitle>
      <div data-name="Mis solicitudes / Pestañas" className="tabs">
        {["Activas", "Completadas"].map((t) => (
          <button
            data-name="Mis solicitudes / Botón"
            key={t}
            className={tab === t ? "selected" : ""}
            onClick={() => setTab(t)}
          >
            {t}
            <span data-name="Mis solicitudes / Contador de pestaña" className="tab-count">
              {t === "Activas" ? activas.length : completadas.length}
            </span>
          </button>
        ))}
      </div>
      <div data-name="Tabla / Contenedor" className="card table-card">
        <div data-name="Mis solicitudes / Tabla desplazable" className="table-scroll">
          <table data-name="Mis solicitudes / Tabla">
            <thead data-name="Mis solicitudes / Encabezado de tabla">
              <tr data-name="Mis solicitudes / Fila">
                <th data-name="Mis solicitudes / Columna · Solicitud">Solicitud</th>
                <th data-name="Mis solicitudes / Columna · Institución">Institución</th>
                <th data-name="Mis solicitudes / Columna · Fecha">Fecha</th>
                <th data-name="Mis solicitudes / Columna · Estado">Estado</th>
                <th data-name="Mis solicitudes / Columna" />
              </tr>
            </thead>
            <tbody data-name="Mis solicitudes / Cuerpo de tabla">
              {listaActual.map((r) => (
                <tr
                  data-name="Mis solicitudes / Fila seleccionable"
                  key={r[1]}
                  onClick={() => navigate(tab === "Activas" ? "tracking" : "credentials")}
                  className="clickable-row"
                >
                  <td data-name="Mis solicitudes / Celda">
                    <strong data-name="Mis solicitudes / Texto destacado">{r[0]}</strong>
                    <small data-name="Mis solicitudes / Texto auxiliar">{r[1]}</small>
                  </td>
                  <td data-name="Mis solicitudes / Celda · 02">{r[2]}</td>
                  <td data-name="Mis solicitudes / Celda · 03">{r[3]}</td>
                  <td data-name="Mis solicitudes / Celda · 04">
                    <Badge
                      tone={
                        r[4] === "En revisión" ? "amber" : r[4] === "Disponible" ? "green" : "blue"
                      }
                      icon={r[4] === "Disponible" ? "check" : "clock"}
                    >
                      {r[4]}
                    </Badge>
                  </td>
                  <td data-name="Mis solicitudes / Celda · 05">
                    <Icon name="chevron" size={17} />
                  </td>
                </tr>
              ))}
                      "19 oct. 2026",
                      "Asignada",
                    ],
                  ]
                : [
                    [
                      "Certificado técnico",
                      "SF-2026-00312",
                      "INFOTEP",
                      "14 oct. 2026",
                      "Disponible",
                    ],
                  ]
              
                <tr
                  data-name="Mis solicitudes / Fila seleccionable"
                  key={r[1]}
                  onClick={() => navigate(tab === "Activas" ? "tracking" : "credentials")}
                  className="clickable-row"
                >
                  <td data-name="Mis solicitudes / Celda">
                    <strong data-name="Mis solicitudes / Texto destacado">{r[0]}</strong>
                    <small data-name="Mis solicitudes / Texto auxiliar">{r[1]}</small>
                  </td>
                  <td data-name="Mis solicitudes / Celda · 02">{r[2]}</td>
                  <td data-name="Mis solicitudes / Celda · 03">{r[3]}</td>
                  <td data-name="Mis solicitudes / Celda · 04">
                    <Badge
                      tone={
                        r[4] === "En revisión" ? "amber" : r[4] === "Disponible" ? "green" : "blue"
                      }
                      icon={r[4] === "Disponible" ? "check" : "clock"}
                    >
                      {r[4]}
                    </Badge>
                  </td>
                  <td data-name="Mis solicitudes / Celda · 05">
                    <Icon name="chevron" size={17} />
                  </td>
                </tr>
              
            </tbody>
          </table>
        </div>
      </div>
      <Info icon="help">
        ¿Hay un error en alguno de tus registros?{" "}
        <button
          data-name="Mis solicitudes / Botón · Solicita una rectificación."
          className="inline-link"
          onClick={() => navigate("rectification")}
        >
          Solicita una rectificación.
        </button>
      </Info>
    </>
  );
}


function Share({
  navigate,
  onCreated,
}) {
  const [step, setStep] = useState(0);
  const [recipient, setRecipient] = useState("Admisiones PUCMM");
  const [email, setEmail] = useState("admisiones@pucmm.edu.do");
  const [purpose, setPurpose] = useState("Admisión universitaria");
  const [days, setDays] = useState("7");
  const [selected, setSelected] = useState([0, 1]);
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}${window.location.pathname}?verificar=valido`;
  if (step === 2)
    return (
      <div data-name="Compartir documentos / Área del formulario" className="narrow-page">
        <Success
          title="Tu historia abre puertas"
          description={`Creaste un acceso seguro para ${recipient}. Estará disponible durante ${days} días.`}
        >
          <Info icon="lock">
            Acceso de demostración. No se envió ningún correo ni se publicaron documentos.
          </Info>
          <div data-name="Compartir documentos / Enlace de acceso seguro" className="share-link">
            <Icon name="link" />
            <span data-name="Compartir documentos / Texto · expediente-unico.do/v/SF-4F2A">
              expediente-unico.do/v/SF-4F2A
            </span>
            <button
              data-name="Compartir documentos / Botón"
              onClick={() => {
                navigator.clipboard
                  ?.writeText(link)
                  .then(() => setCopied(true))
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
      <div data-name="Compartir documentos / Área del formulario · 02" className="narrow-page">
        <Stepper labels={["Configurar acceso", "Revisar y compartir"]} current={step} />
        <form
          data-name="Formulario / Tarjeta del asistente"
          className="card wizard-card"
          onSubmit= {manejarRegistro}
        >
          {step === 0 ? (
            <>
              <h2 data-name="Compartir documentos / Título de sección · Una puerta, bajo tu control">
                Una puerta, bajo tu control
              </h2>
              <p data-name="Compartir documentos / Descripción · Solo el destinatario podrá consultar los documentos seleccionados.">
                Solo el destinatario podrá consultar los documentos seleccionados.
              </p>
              <div data-name="Compartir documentos / Fila de campos" className="form-row">
                <Field label="Destinatario">
                  <input
                    data-name="Compartir documentos / Campo · Persona o institución"
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Persona o institución"
                  />
                </Field>
                <Field label="Correo del destinatario">
                  <input
                    data-name="Compartir documentos / Campo · Correo del destinatario"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>
              </div>
              <Field label="Propósito del acceso">
                <select
                  data-name="Compartir documentos / Selector · Propósito del acceso"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                >
                  <option data-name="Compartir documentos / Opción · Propósito del acceso">
                    Admisión universitaria
                  </option>
                  <option data-name="Compartir documentos / Opción · Propósito del acceso · 02">
                    Solicitud de empleo
                  </option>
                  <option data-name="Compartir documentos / Opción · Propósito del acceso · 03">
                    Beca académica
                  </option>
                  <option data-name="Compartir documentos / Opción · Propósito del acceso · 04">
                    Validación de estudios
                  </option>
                </select>
              </Field>
              <h3
                data-name="Compartir documentos / Subtítulo · Documentos que quieres compartir"
                className="form-section-title"
              >
                Documentos que quieres compartir
              </h3>
              <div
                data-name="Compartir documentos / Selección de documentos"
                className="document-checkboxes"
              >
                {credentials.slice(0, 3).map((c, i) => (
                  <label data-name="Compartir documentos / Etiqueta" key={c.title}>
                    <input
                      data-name="Compartir documentos / Campo"
                      type="checkbox"
                      checked={selected.includes(i)}
                      onChange={() =>
                        setSelected(
                          selected.includes(i) ? selected.filter((n) => n !== i) : [...selected, i],
                        )
                      }
                    />
                    <Icon name={c.icon} size={20} />
                    <span data-name="Compartir documentos / Texto">
                      <strong data-name="Compartir documentos / Texto destacado">{c.title}</strong>
                      <small data-name="Compartir documentos / Texto auxiliar">{c.short}</small>
                    </span>
                    <Badge tone={c.badgeTone} icon={c.badgeIcon} small>
                      {c.badge}
                    </Badge>
                  </label>
                ))}
              </div>
              <h3
                data-name="Compartir documentos / Subtítulo · ¿Por cuánto tiempo?"
                className="form-section-title"
              >
                ¿Por cuánto tiempo?
              </h3>
              <div
                data-name="Compartir documentos / Opciones de vigencia"
                className="validity-chips"
              >
                {["7", "30"].map((d) => (
                  <button
                    data-name="Compartir documentos / Botón · días"
                    type="button"
                    key={d}
                    onClick={() => setDays(d)}
                    className={days === d ? "selected" : ""}
                  >
                    <Icon name="calendar" size={16} />
                    {d} días{days === d && <Icon name="check" size={15} />}
                  </button>
                ))}
              </div>
              <Info icon="shield">Podrás revocar este acceso cuando quieras.</Info>
            </>
          ) : (
            <>
              <h2 data-name="Compartir documentos / Título de sección · Antes de abrir esa puerta">
                Antes de abrir esa puerta
              </h2>
              <p data-name="Compartir documentos / Descripción · Revisa los detalles de tu acceso seguro.">
                Revisa los detalles de tu acceso seguro.
              </p>
              <dl
                data-name="Compartir documentos / Lista de detalles"
                className="detail-list confirmation-details"
              >
                <div data-name="Compartir documentos / Grupo">
                  <dt data-name="Compartir documentos / Nombre del dato · Destinatario">
                    Destinatario
                  </dt>
                  <dd data-name="Compartir documentos / Valor del dato">
                    {recipient}
                    <small data-name="Compartir documentos / Texto auxiliar · 02">{email}</small>
                  </dd>
                </div>
                <div data-name="Compartir documentos / Grupo · 02">
                  <dt data-name="Compartir documentos / Nombre del dato · Propósito">Propósito</dt>
                  <dd data-name="Compartir documentos / Valor del dato · 02">{purpose}</dd>
                </div>
                <div data-name="Compartir documentos / Grupo · 03">
                  <dt data-name="Compartir documentos / Nombre del dato · Vigencia">Vigencia</dt>
                  <dd data-name="Compartir documentos / Valor del dato · días">{days} días</dd>
                </div>
                <div data-name="Compartir documentos / Grupo · 04">
                  <dt data-name="Compartir documentos / Nombre del dato · Documentos">
                    Documentos
                  </dt>
                  <dd data-name="Compartir documentos / Valor del dato · 03">
                    {selected.map((i) => credentials[i].title).join(", ")}
                  </dd>
                </div>
              </dl>
              <Info icon="lock">
                Tu cédula, teléfono y contraseña nunca se comparten. Podrás consultar el historial
                de accesos.
              </Info>
            </>
          )}
          <div
            data-name="Compartir documentos / Acciones del formulario"
            className="wizard-actions"
          >
            <Button
              variant="secondary"
              onClick={() => (step === 1 ? setStep(0) : navigate("home"))}
            >
              {step === 1 ? "Editar" : "Cancelar"}
            </Button>
            <Button
              type="submit"
              disabled={selected.length === 0}
              icon={step === 1 ? "share" : undefined}
            >
              {step === 1 ? "Crear acceso seguro" : "Revisar acceso"}
              <Icon name="arrow" size={16} />
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}

function Access({
  navigate,
  revoked,
  onRevoke,
  shares,
}) {
  const [confirm, setConfirm] = useState(false);
  const [otherRevoked, setOtherRevoked] = useState([]);
  const [target, setTarget] = useState(0);
  const list = [
    {
      recipient: "Admisiones PUCMM",
      email: "admisiones@pucmm.edu.do",
      purpose: "Admisión universitaria",
      days: "7",
      count: 2,
    },
    {
      recipient: "Talento Humano · Grupo Popular",
      email: "talento@popular.com.do",
      purpose: "Solicitud de empleo",
      days: "30",
      count: 3,
    },
    ...shares,
  ];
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
      <div data-name="Accesos y revocación / Listado de accesos" className="access-grid">
        {list.map((s, i) => {
          const isRevoked = i === 0 ? revoked : otherRevoked.includes(i);
          return (
            <div
              data-name="Accesos / Tarjeta de destinatario"
              className="card access-card"
              key={`${s.recipient}-${i}`}
            >
              <div
                data-name="Accesos y revocación / Encabezado del acceso"
                className="access-heading"
              >
                <span
                  data-name="Accesos y revocación / Contenedor de icono"
                  className="square-icon lilac-icon"
                >
                  <Icon name="building" size={23} />
                </span>
                <Badge tone={isRevoked ? "red" : "green"} icon={isRevoked ? "alert" : "clock"}>
                  {isRevoked ? "Revocado" : `Vence en ${s.days} días`}
                </Badge>
              </div>
              <h2 data-name="Accesos y revocación / Título de sección">{s.recipient}</h2>
              <p data-name="Accesos y revocación / Descripción">{s.email}</p>
              <dl data-name="Accesos y revocación / Lista de detalles" className="detail-list">
                <div data-name="Accesos y revocación / Grupo">
                  <dt data-name="Accesos y revocación / Nombre del dato · Propósito">Propósito</dt>
                  <dd data-name="Accesos y revocación / Valor del dato">{s.purpose}</dd>
                </div>
                <div data-name="Accesos y revocación / Grupo · 02">
                  <dt data-name="Accesos y revocación / Nombre del dato · Documentos">
                    Documentos
                  </dt>
                  <dd data-name="Accesos y revocación / Valor del dato · documentos compartidos">
                    {s.count} documentos compartidos
                  </dd>
                </div>
                <div data-name="Accesos y revocación / Grupo · 03">
                  <dt data-name="Accesos y revocación / Nombre del dato · Última consulta">
                    Última consulta
                  </dt>
                  <dd data-name="Accesos y revocación / Valor del dato · 02">
                    {i === 0 ? "19 oct. 2026 · 10:42 a. m." : "Sin consultas"}
                  </dd>
                </div>
              </dl>
              <div
                data-name="Accesos y revocación / Acciones del acceso"
                className="access-actions"
              >
                <Button
                  variant="secondary"
                  icon="external"
                  onClick={() => navigate(isRevoked ? "verify-revoked" : "verify")}
                >
                  Verificar acceso
                </Button>
                {!isRevoked && (
                  <Button
                    variant="danger"
                    icon="close"
                    onClick={() => {
                      setTarget(i);
                      setConfirm(true);
                    }}
                  >
                    Revocar
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <section data-name="Accesos y revocación / Historial de consultas" className="access-history">
        <SectionHeading title="Historial de consultas" />
        <div data-name="Tabla / Contenedor" className="card table-card">
          <div data-name="Accesos y revocación / Tabla desplazable" className="table-scroll">
            <table data-name="Accesos y revocación / Tabla">
              <thead data-name="Accesos y revocación / Encabezado de tabla">
                <tr data-name="Accesos y revocación / Fila">
                  <th data-name="Accesos y revocación / Columna · Destinatario">Destinatario</th>
                  <th data-name="Accesos y revocación / Columna · Actividad">Actividad</th>
                  <th data-name="Accesos y revocación / Columna · Fecha y hora">Fecha y hora</th>
                  <th data-name="Accesos y revocación / Columna · Estado">Estado</th>
                </tr>
              </thead>
              <tbody data-name="Accesos y revocación / Cuerpo de tabla">
                <tr data-name="Accesos y revocación / Fila · 02">
                  <td data-name="Accesos y revocación / Celda">
                    <strong data-name="Accesos y revocación / Texto destacado · Admisiones PUCMM">
                      Admisiones PUCMM
                    </strong>
                    <small data-name="Accesos y revocación / Texto auxiliar · República Dominicana">
                      República Dominicana
                    </small>
                  </td>
                  <td data-name="Accesos y revocación / Celda · Consultó 2 documentos">
                    Consultó 2 documentos
                  </td>
                  <td data-name="Accesos y revocación / Celda · 19 oct. 2026 · 10:42 a. m.">
                    19 oct. 2026 · 10:42 a. m.
                  </td>
                  <td data-name="Accesos y revocación / Celda · 02">
                    <Badge icon="eye" tone="blue" small>
                      Consulta autorizada
                    </Badge>
                  </td>
                </tr>
                {revoked && (
                  <tr data-name="Accesos y revocación / Fila · 03">
                    <td data-name="Accesos y revocación / Celda · 03">
                      <strong data-name="Accesos y revocación / Texto destacado · María Fernández">
                        María Fernández
                      </strong>
                      <small data-name="Accesos y revocación / Texto auxiliar · Titular del expediente">
                        Titular del expediente
                      </small>
                    </td>
                    <td data-name="Accesos y revocación / Celda · Revocó el acceso de PUCMM">
                      Revocó el acceso de PUCMM
                    </td>
                    <td data-name="Accesos y revocación / Celda · Hoy · Ahora">Hoy · Ahora</td>
                    <td data-name="Accesos y revocación / Celda · 04">
                      <Badge icon="alert" tone="red" small>
                        Acceso revocado
                      </Badge>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Info icon="shield">
        Revocar un acceso es inmediato. El destinatario ya no podrá consultar tus documentos.
      </Info>
      {confirm && (
        <Modal title="¿Cerrar esta puerta?" onClose={() => setConfirm(false)}>
          <span data-name="Accesos y revocación / Icono de advertencia" className="modal-alert">
            <Icon name="lock" size={27} />
          </span>
          <p data-name="Accesos y revocación / Descripción · perderá el acceso a tus documentos de inmediato. Tu expediente permanecerá seguro y sin ca">
            <strong data-name="Accesos y revocación / Texto destacado">
              {list[target].recipient}
            </strong>{" "}
            perderá el acceso a tus documentos de inmediato. Tu expediente permanecerá seguro y sin
            cambios.
          </p>
          <Info icon="help">Podrás crear un nuevo acceso cuando lo necesites.</Info>
          <div
            data-name="Accesos y revocación / Acciones del formulario"
            className="wizard-actions"
          >
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Conservar acceso
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (target === 0) onRevoke();
                else setOtherRevoked([...otherRevoked, target]);
                setConfirm(false);
              }}
            >
              Sí, revocar acceso
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}
function Modal({
  title,
  onClose,
  children,
}) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      data-name={`Diálogo / ${title}`}
      ref={dialog}
      className="modal"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div data-name="Ventana de confirmación / Encabezado del diálogo" className="modal-heading">
        <h2 data-name="Ventana de confirmación / Título de sección">{title}</h2>
        <button
          data-name="Ventana de confirmación / Botón · Cerrar"
          className="icon-button"
          aria-label="Cerrar"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Rectification({ navigate }) {
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState("");
  return (
    <>
      <PageTitle
        title="Tu historia, sin errores"
        description="Solicita a la institución la corrección de un registro."
        back={() => navigate("credentials")}
      />
      <div data-name="Rectificación / Área del formulario" className="narrow-page">
        {sent ? (
          <Success
            title="Recibimos tu rectificación"
            description="La institución revisará tu evidencia. Te avisaremos cuando haya una respuesta."
          >
            <div data-name="Rectificación / Referencia del trámite" className="reference-box">
              <span data-name="Rectificación / Texto · REFERENCIA DE RECTIFICACIÓN">
                REFERENCIA DE RECTIFICACIÓN
              </span>
              <strong data-name="Rectificación / Texto destacado · SF-REC-2026-0082">
                SF-REC-2026-0082
              </strong>
            </div>
            <Button onClick={() => navigate("requests")}>Ver mis solicitudes</Button>
          </Success>
        ) : (
          <form
            data-name="Formulario / Tarjeta del asistente"
            className="card wizard-card"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h2 data-name="Rectificación / Título de sección · Cada dato importa">
              Cada dato importa
            </h2>
            <p data-name="Rectificación / Descripción · Cuéntanos qué debemos revisar.">
              Cuéntanos qué debemos revisar.
            </p>
            <Field label="Registro que quieres corregir">
              <select data-name="Rectificación / Selector · Registro que quieres corregir">
                {credentials.map((c) => (
                  <option
                    data-name="Rectificación / Opción · Registro que quieres corregir"
                    key={c.title}
                  >
                    {c.title} · {c.short}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="¿Cuál es el error?">
              <textarea
                data-name="Rectificación / Área de texto · Describe el dato incorrecto y cuál debería ser la información correcta."
                rows={5}
                required
                minLength={10}
                placeholder="Describe el dato incorrecto y cuál debería ser la información correcta."
              />
            </Field>
            <Field label="Evidencia de respaldo">
              <label
                data-name="Rectificación / Etiqueta · Evidencia de respaldo"
                className="upload-zone compact"
              >
                <Icon name="upload" size={24} />
                <strong data-name="Rectificación / Texto destacado · Evidencia de respaldo">
                  {file || "Adjunta tu evidencia"}
                </strong>
                <span data-name="Rectificación / Texto · Evidencia de respaldo">
                  PDF, JPG o PNG · Máximo 10 MB
                </span>
                <input
                  data-name="Rectificación / Campo · Evidencia de respaldo"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFile(e.target.files?.[0]?.name || "")}
                />
              </label>
            </Field>
            <Info icon="building">
              Solo la institución emisora puede corregir un registro oficial. Tus documentos
              originales se conservarán.
            </Info>
            <Button type="submit" icon="arrow">
              Enviar rectificación
            </Button>
          </form>
        )}
      </div>
    </>
  );
}
function Notifications({ navigate }) {
  const [read, setRead] = useState(false);
  const data = [
    {
      icon: "shield",
      title: "Un nuevo logro en tu billetera",
      description: "PUCMM agregó tu certificado de estudios. Ya puedes consultarlo y compartirlo.",
      time: "Hace 2 horas",
      page: "credentials",
      tone: "green",
    },
    {
      icon: "clock",
      title: "Tu solicitud avanza",
      description:
        "Tu récord de notas SF-2026-00418 está en revisión por el departamento de Registro.",
      time: "Hoy, 8:45 a. m.",
      page: "tracking",
      tone: "amber",
    },
    {
      icon: "eye",
      title: "Consultaron tus documentos",
      description: "Admisiones PUCMM consultó los documentos de tu acceso compartido.",
      time: "Ayer, 10:42 a. m.",
      page: "access",
      tone: "blue",
    },
    {
      icon: "lock",
      title: "Siempre tienes el control",
      description: "Recuerda que puedes revocar tus accesos compartidos en cualquier momento.",
      time: "18 de octubre, 2026",
      page: "access",
      tone: "blue",
    },
  ];
  return (
    <>
      <PageTitle
        title="Lo que pasa con tu historia"
        description="Novedades importantes, sin perderte de nada."
      >
        <Button variant="secondary" icon="check" onClick={() => setRead(true)}>
          {read ? "Todo está al día" : "Marcar todas como leídas"}
        </Button>
      </PageTitle>
      <div data-name="Notificaciones / Listado" className="card notifications-list">
        {data.map((n, i) => (
          <button
            data-name="Notificaciones / Botón"
            key={n.title}
            onClick={() => navigate(n.page)}
            className={`notification-row ${!read && i < 2 ? "unread" : ""}`}
          >
            <span
              data-name="Notificaciones / Icono de actividad"
              className={`activity-dot ${n.tone}-activity`}
            >
              <Icon name={n.icon} size={21} />
            </span>
            <span data-name="Notificaciones / Texto">
              <strong data-name="Notificaciones / Texto destacado">{n.title}</strong>
              <p data-name="Notificaciones / Descripción">{n.description}</p>
              <small data-name="Notificaciones / Texto auxiliar">{n.time}</small>
            </span>
            {!read && i < 2 && (
              <i data-name="Notificaciones / Indicador de no leída" className="unread-dot" />
            )}
            <Icon name="chevron" size={17} />
          </button>
        ))}
      </div>
    </>
  );
}

function Registration({ onComplete, onExit }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [docType, setDoctype] = useState("");
  const [docNumber, setDocNumber] = useState("");
  const [file, setFile] = useState("");
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(45);
  const [identificadorUnico, setIdentificadorUnico] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (step !== 2 || seconds === 0) return;
    const t = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, step]);

  const manejarRegistro = async (e) => {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    try {
      setGuardando(true);
      const nuevoUsuario = await registrarUsuario({
        nombre: name,
        correo: email,
        telefono: phone,
        tipo_documento: docType,
        numero_documento: docNumber,
        identificador_unico: identificadorUnico
      });
      localStorage.setItem("expediente_usuario_id", nuevoUsuario.id);
      onComplete(nuevoUsuario);
    } catch (err) {
      alert("Error al registrar usuario: " + err.message);
    } finally {
      setGuardando(false);
    }
      
  
  };
  return (
    <div data-name={`Registro / Paso ${step + 1} de 3`} className="registration-layout">
      <div data-name="Registro / Panel de bienvenida" className="registration-brand">
        <Logo light />
        <div data-name="Registro / Grupo">
          <span
            data-name="Registro / Texto · TU ESFUERZO MERECE LLEGAR MÁS LEJOS"
            className="eyebrow"
          >
            TU ESFUERZO MERECE LLEGAR MÁS LEJOS
          </span>
          <h1 data-name="Registro / Título principal · Tu historia. Tu futuro.">
            Tu historia.
            <br data-name="Registro / Elemento" />
            Tu futuro.
            <br data-name="Registro / Elemento · 02" />
            <span data-name="Registro / Texto · En tus manos.">En tus manos.</span>
          </h1>
          <p data-name="Registro / Descripción · Una billetera para tus logros. Todas las puertas que aún están por abrir.">
            Una billetera para tus logros.
            <br data-name="Registro / Elemento · 03" />
            Todas las puertas que aún están por abrir.
          </p>
          <div
            data-name="Registro / Ilustración de credencial"
            className="registration-illustration"
          >
            <div data-name="Registro / Credencial decorativa" className="floating-file">
              <Icon name="cap" size={40} />
              <span data-name="Registro / Texto · Una historia de posibilidades.">
                Una historia de posibilidades.
              </span>
              <Badge>Oficial verificado</Badge>
            </div>
          </div>
        </div>
        <span
          data-name="Registro / Texto · Expediente único · Tu historia, siempre contigo."
          className="registration-copyright"
        >
          Expediente único · Tu historia, siempre contigo.
        </span>
      </div>
      <div data-name="Registro / Formulario de registro" className="registration-content">
        <button
          data-name="Registro / Botón · Explorar el prototipo"
          className="back-link"
          onClick={onExit}
        >
          <Icon name="arrow" size={16} />
          Explorar el prototipo
        </button>
        <div data-name="Registro / Marca móvil" className="registration-mobile-logo">
          <Logo />
        </div>
        <form
          data-name="Registro / Formulario"
          onSubmit= {manejarRegistro}
        >
          <Stepper labels={["Tu información", "Tu identidad", "Tu seguridad"]} current={step} />
          <span data-name="Registro / Texto · PASO DE 3" className="eyebrow">
            PASO {step + 1} DE 3
          </span>
          <h1 data-name="Registro / Título principal">
            {step === 0
              ? "Tu futuro empieza aquí"
              : step === 1
                ? "Pongámosle nombre a tu historia"
                : "Una capa más de seguridad"}
          </h1>
          <p data-name="Registro / Descripción">
            {step === 0
              ? "Crea tu billetera académica. Lo que has logrado merece estar contigo."
              : step === 1
                ? "Verifica tu identidad para vincular tus registros de forma segura."
                : `Ingresa el código de 6 dígitos enviado a tu teléfono terminado en ${phone.replace(/\D/g, "").slice(-4) || "0000"}.`}
          </p>
          {step === 0 && (
            <>
              <Field label="Nombre completo">
                <input
                  data-name="Registro / Campo · Nombre completo"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>
              <Field label="Correo electrónico">
                <input
                  data-name="Registro / Campo · Correo electrónico"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              <Field label="Teléfono celular">
                <input
                  data-name="Registro / Campo · Teléfono celular"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+1 (809) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Field>
              <Field label="tipo de documento">
                <select data-name="Registro / Selector · Tipo de documento">
                  <option data-name="Registro / Opción · Tipo de documento">Cédula</option>
                  <option data-name="Registro / Opción · Tipo de documento · 02">Pasaporte</option>
                  <option data-name="Registro / Opción · Tipo de documento · 03">
                    Acta de nacimiento
                  </option>
                </select>
              </Field>
              <Field label="Número de documento">
                <input
                  data-name="Registro / Campo · Número de documento"
                  required
                  placeholder="000-0000000-0"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </Field>
              <Info icon="lock">
                Tu cédula sirve para vincular tus registros. Nunca es tu contraseña.
              </Info>
            </>
          )}
          {step === 1 && (
            <>
              <Field label="Tipo de documento">
                <select data-name="Registro / Selector · Tipo de documento">
                  <option data-name="Registro / Opción · Tipo de documento">Cédula</option>
                  <option data-name="Registro / Opción · Tipo de documento · 02">Pasaporte</option>
                  <option data-name="Registro / Opción · Tipo de documento · 03">
                    Acta de nacimiento
                  </option>
                </select>
              </Field>
              <Field label="Número de documento">
                <input
                  data-name="Registro / Campo · 000-0000000-0"
                  required
                  placeholder="000-0000000-0"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </Field>
              <Field label="Foto del documento">
                <label data-name="Registro / Etiqueta · Foto del documento" className="upload-zone">
                  <Icon name="upload" size={26} />
                  <strong data-name="Registro / Texto destacado · Foto del documento">
                    {file || "Toca para subir una foto"}
                  </strong>
                  <span data-name="Registro / Texto · Foto del documento">
                    JPG, PNG o PDF · Hasta 10 MB
                  </span>
                  <input
                    data-name="Registro / Campo · Foto del documento"
                    required
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => setFile(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </Field>
              <Info icon="shield">
                Tus datos solo se usan para verificar tu identidad. En este prototipo, no se
                almacena ningún archivo.
              </Info>
            </>
          )}
          {step === 2 && (
            <>
              <Field label="Código de seguridad">
                <input
                  data-name="Registro / Campo · 000000"
                  className="mfa-input"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  placeholder="000000"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
              </Field>
              <p data-name="Registro / Temporizador de reenvío" className="resend-text">
                {seconds ? (
                  `Podrás reenviar el código en 00:${String(seconds).padStart(2, "0")}`
                ) : (
                  <button
                    data-name="Registro / Botón · Reenviar código"
                    type="button"
                    className="text-link"
                    onClick={() => setSeconds(45)}
                  >
                    Reenviar código
                  </button>
                )}
              </p>
              <Info icon="help">
                Modo de demostración: ingresa cualquier código de 6 dígitos. No se enviará un SMS
                real.
              </Info>
            </>
          )}
          <Button type="submit" className="full-width">
            {step === 2 ? "Verificar y entrar" : "Continuar"}
            <Icon name="arrow" size={17} />
          </Button>
          {step > 0 && (
            <Button variant="ghost" className="full-width" onClick={() => setStep(step - 1)}>
              Volver al paso anterior
            </Button>
          )}
          <p
            data-name="Registro / Descripción · Al continuar, aceptas los términos de uso y la política de privacidad de esta demostración"
            className="terms"
          >
            Al continuar, aceptas los términos de uso y la política de privacidad de esta
            demostración.
          </p>
        </form>
        <div
          data-name="Registro / Grupo · Tu información, siempre bajo tu control."
          className="secure-caption"
        >
          <Icon name="lock" size={13} />
          Tu información, siempre bajo tu control.
        </div>
      </div>
    </div>
  );
}

function PublicVerification({
  initialStatus,
  onExit,
}) {
  const [status, setStatus] = useState(initialStatus);
  const states = {
    valid: {
      title: "Documento válido",
      subtitle: "Su autenticidad e integridad han sido verificadas.",
      icon: "shield",
      tone: "green",
    },
    revoked: {
      title: "Acceso revocado",
      subtitle: "El titular o la institución revocó este documento o acceso.",
      icon: "alert",
      tone: "red",
    },
    altered: {
      title: "Documento alterado",
      subtitle: "La huella digital no coincide con el documento original.",
      icon: "alert",
      tone: "red",
    },
    unknown: {
      title: "No verificable",
      subtitle: "No encontramos información suficiente para verificar este documento.",
      icon: "help",
      tone: "amber",
    },
  };
  const s = states[status];
  return (
    <div data-name={`Verificación pública / ${s.title}`} className="public-page">
      <header data-name="Verificación pública / Encabezado">
        <button data-name="Verificación pública / Botón" onClick={onExit}>
          <Logo />
        </button>
        <span data-name="Verificación pública / Texto · Verificación pública">
          <Icon name="lock" size={14} />
          Verificación pública
        </span>
      </header>
      <main data-name="Verificación pública / Contenido">
        <div data-name="Verificación pública / Resultado" className="card public-card">
          <span
            data-name="Verificación pública / Texto"
            className={`public-status public-${s.tone}`}
          >
            <Icon name={s.icon} size={44} />
          </span>
          <span
            data-name="Verificación pública / Texto · VERIFICACIÓN DE CREDENCIAL"
            className="eyebrow"
          >
            VERIFICACIÓN DE CREDENCIAL
          </span>
          <h1 data-name="Verificación pública / Título principal">{s.title}</h1>
          <p data-name="Verificación pública / Descripción">{s.subtitle}</p>
          {status !== "unknown" && (
            <dl data-name="Verificación pública / Lista de detalles" className="detail-list">
              <div data-name="Verificación pública / Grupo">
                <dt data-name="Verificación pública / Nombre del dato · Institución emisora">
                  Institución emisora
                </dt>
                <dd data-name="Verificación pública / Valor del dato · Liceo Federico Henríquez y Carvajal">
                  Liceo Federico Henríquez y Carvajal
                </dd>
              </div>
              <div data-name="Verificación pública / Grupo · 02">
                <dt data-name="Verificación pública / Nombre del dato · Tipo de documento">
                  Tipo de documento
                </dt>
                <dd data-name="Verificación pública / Valor del dato · Título de bachiller">
                  Título de bachiller
                </dd>
              </div>
              <div data-name="Verificación pública / Grupo · 03">
                <dt data-name="Verificación pública / Nombre del dato · Fecha de emisión">
                  Fecha de emisión
                </dt>
                <dd data-name="Verificación pública / Valor del dato · 18 de agosto de 2022">
                  18 de agosto de 2022
                </dd>
              </div>
              <div data-name="Verificación pública / Grupo · 04">
                <dt data-name="Verificación pública / Nombre del dato · Estado">Estado</dt>
                <dd data-name="Verificación pública / Valor del dato">
                  <Badge tone={s.tone} icon={s.icon}>
                    {status === "valid"
                      ? "Oficial verificado"
                      : status === "revoked"
                        ? "Revocado"
                        : "Alterado"}
                  </Badge>
                </dd>
              </div>
            </dl>
          )}
          <Info icon="lock">Por privacidad, no se muestran cédula ni calificaciones.</Info>
          <p
            data-name="Verificación pública / Descripción · Verificación segura por"
            className="public-issuer"
          >
            Verificación segura por{" "}
            <strong data-name="Verificación pública / Texto destacado · Expediente único.">
              Expediente único.
            </strong>
          </p>
        </div>
        <div
          data-name="Verificación pública / Selector de estados de demostración"
          className="prototype-variants"
        >
          <span data-name="Verificación pública / Texto · EXPLORAR ESTADOS DEL PROTOTIPO">
            EXPLORAR ESTADOS DEL PROTOTIPO
          </span>
          <div data-name="Verificación pública / Grupo · 05">
            {Object.entries({
              valid: "Válido",
              revoked: "Revocado",
              altered: "Alterado",
              unknown: "No verificable",
            }).map(([v, label]) => (
              <button
                data-name="Verificación pública / Botón · 02"
                className={status === v ? "selected" : ""}
                key={v}
                onClick={() => setStatus(v)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            data-name="Verificación pública / Botón · Volver a mi billetera"
            className="text-link"
            onClick={onExit}
          >
            Volver a mi billetera
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </main>
      <footer data-name="Verificación pública / Pie · La confianza empieza con una historia verificable.">
        La confianza empieza con una historia verificable.
      </footer>
    </div>
  );
}

const inboxRows = [
  [
    "SF-2026-00418",
    "María Fernández",
    "MF",
    "Ingeniería de Sistemas",
    "Récord de notas",
    "En revisión",
    "2 días restantes",
  ],
  [
    "SF-2026-00417",
    "José Antonio Pérez",
    "JP",
    "Administración de Empresas",
    "Certificado de estudios",
    "Presentada",
    "5 días restantes",
  ],
  [
    "SF-2026-00416",
    "Valentina Rodríguez",
    "VR",
    "Medicina",
    "Título",
    "Aprobada",
    "1 día restante",
  ],
  [
    "SF-2026-00415",
    "Carlos Miguel Santos",
    "CS",
    "Ingeniería Civil",
    "Récord de notas",
    "En revisión",
    "3 días restantes",
  ],
  [
    "SF-2026-00414",
    "Isabella Martínez",
    "IM",
    "Psicología",
    "Certificado de estudios",
    "Disponible",
    "Completada",
  ],
  ["SF-2026-00413", "Luis Daniel Gómez", "LG", "Derecho", "Título", "Asignada", "4 días restantes"],
];
function StatusBadge({ status }) {
  return (
    <Badge
      tone={
        status === "En revisión"
          ? "amber"
          : ["Aprobada", "Disponible", "Autorizada"].includes(status)
            ? "green"
            : "blue"
      }
      icon={
        ["Aprobada", "Disponible", "Autorizada"].includes(status)
          ? "check"
          : status === "En revisión"
            ? "clock"
            : "file"
      }
      small
    >
      {status}
    </Badge>
  );
}
function InstitutionInbox({ notify }) {
  const [filter, setFilter] = useState("Todas");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [assigned, setAssigned] = useState([]);
  const [approved, setApproved] = useState([]);
  const effectiveStatus = (r) =>
    approved.includes(r[0]) ? "Aprobada" : assigned.includes(r[0]) ? "Asignada" : r[5];
  const rows = inboxRows.filter(
    (r) =>
      (filter === "Todas" || effectiveStatus(r) === filter) &&
      `${r[0]} ${r[1]} ${r[4]}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        title="Cada solicitud, una oportunidad"
        description="Acompaña el próximo paso de tus estudiantes."
      >
        <span
          data-name="Institución · Bandeja de solicitudes / Texto · PUCMM · Registro académico"
          className="institution-label"
        >
          <Icon name="building" />
          PUCMM · Registro académico
        </span>
      </PageTitle>
      <div
        data-name="Institución · Bandeja de solicitudes / Indicadores institucionales"
        className="institution-stats"
      >
        {[
          {
            label: "Solicitudes recibidas",
            value: "48",
            icon: "file",
            detail: "Este mes",
            tone: "lilac",
          },
          {
            label: "Por atender",
            value: "12",
            icon: "clock",
            detail: "Requieren tu atención",
            tone: "amber",
          },
          {
            label: "En revisión",
            value: "08",
            icon: "activity",
            detail: "En manos de tu equipo",
            tone: "blue",
          },
          {
            label: "Completadas",
            value: "28",
            icon: "shield",
            detail: "Historias que avanzan",
            tone: "green",
          },
        ].map((s) => (
          <div
            data-name="Institución / Tarjeta de indicador"
            className="card institutional-stat"
            key={s.label}
          >
            <div data-name="Institución · Bandeja de solicitudes / Grupo">
              <span data-name="Institución · Bandeja de solicitudes / Texto">{s.label}</span>
              <strong data-name="Institución · Bandeja de solicitudes / Texto destacado">
                {s.value}
              </strong>
              <small data-name="Institución · Bandeja de solicitudes / Texto auxiliar">
                {s.detail}
              </small>
            </div>
            <span
              data-name="Institución · Bandeja de solicitudes / Contenedor de icono"
              className={`square-icon ${s.tone}-icon`}
            >
              <Icon name={s.icon} size={23} />
            </span>
          </div>
        ))}
      </div>
      <div data-name="Tabla / Contenedor" className="card table-card inbox-card">
        <div
          data-name="Institución · Bandeja de solicitudes / Encabezado de tabla"
          className="table-header"
        >
          <div data-name="Institución · Bandeja de solicitudes / Grupo · 02">
            <h2 data-name="Institución · Bandeja de solicitudes / Título de sección · Bandeja de solicitudes">
              Bandeja de solicitudes
            </h2>
            <p data-name="Institución · Bandeja de solicitudes / Descripción · Gestiona y da seguimiento a los trámites académicos.">
              Gestiona y da seguimiento a los trámites académicos.
            </p>
          </div>
          <Button
            variant="secondary"
            icon="download"
            onClick={() => {
              const csv = [
                "Referencia,Estudiante,Servicio,Estado,Plazo",
                ...rows.map((r) => `${r[0]},${r[1]},${r[4]},${effectiveStatus(r)},${r[6]}`),
              ].join("\n");
              const url = URL.createObjectURL(
                new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8;" }),
              );
              const a = document.createElement("a");
              a.href = url;
              a.download = "solicitudes-pucmm.csv";
              a.click();
              URL.revokeObjectURL(url);
              notify("Reporte de solicitudes descargado.");
            }}
          >
            Exportar
          </Button>
        </div>
        <div
          data-name="Institución · Bandeja de solicitudes / Búsqueda y filtros de solicitudes"
          className="inbox-toolbar"
        >
          <div
            data-name="Institución · Bandeja de solicitudes / Campo de búsqueda"
            className="input-search"
          >
            <Icon name="search" size={17} />
            <input
              data-name="Institución · Bandeja de solicitudes / Campo · Buscar solicitudes"
              placeholder="Buscar referencia o estudiante..."
              aria-label="Buscar solicitudes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            data-name="Institución · Bandeja de solicitudes / Selector · Estado de solicitud"
            value={filter}
            aria-label="Estado de solicitud"
            onChange={(e) => setFilter(e.target.value)}
          >
            {["Todas", "Presentada", "Asignada", "En revisión", "Aprobada", "Disponible"].map(
              (v) => (
                <option data-name="Institución · Bandeja de solicitudes / Opción" key={v}>
                  {v}
                </option>
              ),
            )}
          </select>
        </div>
        <div
          data-name="Institución · Bandeja de solicitudes / Tabla desplazable"
          className="table-scroll"
        >
          <table
            data-name="Institución · Bandeja de solicitudes / Bandeja de solicitudes"
            className="inbox-table"
          >
            <thead data-name="Institución · Bandeja de solicitudes / Encabezado de tabla · 02">
              <tr data-name="Institución · Bandeja de solicitudes / Fila">
                <th data-name="Institución · Bandeja de solicitudes / Columna · Referencia">
                  Referencia
                </th>
                <th data-name="Institución · Bandeja de solicitudes / Columna · Estudiante">
                  Estudiante
                </th>
                <th data-name="Institución · Bandeja de solicitudes / Columna · Servicio">
                  Servicio
                </th>
                <th data-name="Institución · Bandeja de solicitudes / Columna · Estado">Estado</th>
                <th data-name="Institución · Bandeja de solicitudes / Columna · Plazo">Plazo</th>
                <th data-name="Institución · Bandeja de solicitudes / Columna" />
              </tr>
            </thead>
            <tbody data-name="Institución · Bandeja de solicitudes / Cuerpo de tabla">
              {rows.map((r) => (
                <tr
                  data-name="Institución · Bandeja de solicitudes / Fila seleccionable"
                  key={r[0]}
                  className="clickable-row"
                  onClick={() => setSelected(r)}
                >
                  <td data-name="Institución · Bandeja de solicitudes / Celda">
                    <span
                      data-name="Institución · Bandeja de solicitudes / Código de referencia"
                      className="reference-text"
                    >
                      {r[0]}
                    </span>
                  </td>
                  <td data-name="Institución · Bandeja de solicitudes / Celda · 02">
                    <div
                      data-name="Institución · Bandeja de solicitudes / Identidad del estudiante"
                      className="table-person"
                    >
                      <span
                        data-name="Institución · Bandeja de solicitudes / Avatar"
                        className="avatar"
                      >
                        {r[2]}
                      </span>
                      <span data-name="Institución · Bandeja de solicitudes / Texto · 02">
                        <strong data-name="Institución · Bandeja de solicitudes / Texto destacado · 02">
                          {r[1]}
                        </strong>
                        <small data-name="Institución · Bandeja de solicitudes / Texto auxiliar · 02">
                          {r[3]}
                        </small>
                      </span>
                    </div>
                  </td>
                  <td data-name="Institución · Bandeja de solicitudes / Celda · 03">{r[4]}</td>
                  <td data-name="Institución · Bandeja de solicitudes / Celda · 04">
                    <StatusBadge status={effectiveStatus(r)} />
                  </td>
                  <td data-name="Institución · Bandeja de solicitudes / Celda · 05">
                    <span
                      data-name="Institución · Bandeja de solicitudes / Texto · 03"
                      className={r[6] === "1 día restante" ? "deadline-warning" : ""}
                    >
                      {r[6] === "Completada" && <Icon name="check" size={13} />}
                      {r[6]}
                    </span>
                  </td>
                  <td data-name="Institución · Bandeja de solicitudes / Celda · 06">
                    <Icon name="chevron" size={16} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <div
              data-name="Institución · Bandeja de solicitudes / Estado sin resultados"
              className="empty-state"
            >
              <Icon name="search" size={30} />
              <h3 data-name="Institución · Bandeja de solicitudes / Subtítulo · No encontramos solicitudes">
                No encontramos solicitudes
              </h3>
              <p data-name="Institución · Bandeja de solicitudes / Descripción · Prueba con otro nombre, referencia o estado.">
                Prueba con otro nombre, referencia o estado.
              </p>
            </div>
          )}
        </div>
        <div
          data-name="Institución · Bandeja de solicitudes / Paginación de resultados"
          className="table-pagination"
        >
          <span data-name="Institución · Bandeja de solicitudes / Texto · Mostrando de solicitudes">
            Mostrando {rows.length} de {inboxRows.length} solicitudes
          </span>
          <span data-name="Institución · Bandeja de solicitudes / Texto · Página 1 de 1">
            Página 1 de 1
          </span>
        </div>
      </div>
      <Info icon="shield">
        Cada documento emitido incluye una firma institucional y una huella digital para proteger su
        autenticidad.
      </Info>
      {selected && (
        <Modal title={`Solicitud ${selected[0]}`} onClose={() => setSelected(null)}>
          <dl
            data-name="Institución · Bandeja de solicitudes / Lista de detalles"
            className="detail-list"
          >
            <div data-name="Institución · Bandeja de solicitudes / Grupo · 03">
              <dt data-name="Institución · Bandeja de solicitudes / Nombre del dato · Estudiante">
                Estudiante
              </dt>
              <dd data-name="Institución · Bandeja de solicitudes / Valor del dato">
                {selected[1]}
              </dd>
            </div>
            <div data-name="Institución · Bandeja de solicitudes / Grupo · 04">
              <dt data-name="Institución · Bandeja de solicitudes / Nombre del dato · Servicio">
                Servicio
              </dt>
              <dd data-name="Institución · Bandeja de solicitudes / Valor del dato · 02">
                {selected[4]}
              </dd>
            </div>
            <div data-name="Institución · Bandeja de solicitudes / Grupo · 05">
              <dt data-name="Institución · Bandeja de solicitudes / Nombre del dato · Estado actual">
                Estado actual
              </dt>
              <dd data-name="Institución · Bandeja de solicitudes / Valor del dato · 03">
                <StatusBadge status={effectiveStatus(selected)} />
              </dd>
            </div>
            <div data-name="Institución · Bandeja de solicitudes / Grupo · 06">
              <dt data-name="Institución · Bandeja de solicitudes / Nombre del dato · Programa">
                Programa
              </dt>
              <dd data-name="Institución · Bandeja de solicitudes / Valor del dato · 04">
                {selected[3]}
              </dd>
            </div>
          </dl>
          <Info icon="help">
            Las actualizaciones son simuladas y solo se mantienen durante esta sesión.
          </Info>
          <div
            data-name="Institución · Bandeja de solicitudes / Acciones del formulario"
            className="wizard-actions"
          >
            <Button
              variant="secondary"
              onClick={() => {
                setAssigned([...assigned, selected[0]]);
                setSelected(null);
                notify("Solicitud asignada a tu equipo.");
              }}
            >
              Asignar al equipo
            </Button>
            <Button
              icon="check"
              onClick={() => {
                setApproved([...approved, selected[0]]);
                setSelected(null);
                notify("Solicitud aprobada en la demostración.");
              }}
            >
              Aprobar solicitud
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}

function BulkImport() {
  const [filename, setFilename] = useState("");
  const [imported, setImported] = useState(false);
  const input = useRef(null);
  const choose = (name) => {
    setFilename(name);
    setImported(false);
  };
  return (
    <>
      <PageTitle
        title="Muchos logros. Un solo paso."
        description="Importa registros académicos de forma organizada y segura."
      >
        <Badge tone="blue" icon="building">
          PUCMM
        </Badge>
      </PageTitle>
      <div data-name="Importación / Carga de archivo" className="card import-card">
        <div
          data-name="Institución · Importación masiva / Encabezado de tabla"
          className="table-header"
        >
          <div data-name="Institución · Importación masiva / Grupo">
            <h2 data-name="Institución · Importación masiva / Título de sección · Importación masiva">
              Importación masiva
            </h2>
            <p data-name="Institución · Importación masiva / Descripción · Carga tu archivo y revisa los datos antes de importarlos.">
              Carga tu archivo y revisa los datos antes de importarlos.
            </p>
          </div>
          <button
            data-name="Institución · Importación masiva / Botón · Descargar plantilla"
            className="text-link"
            onClick={() => {
              const url = URL.createObjectURL(
                new Blob(
                  [
                    "nombre,correo,programa,calificacion\nMaría Fernández,maria@ejemplo.do,Ingeniería de Sistemas,95",
                  ],
                  { type: "text/csv;charset=utf-8;" },
                ),
              );
              const a = document.createElement("a");
              a.href = url;
              a.download = "plantilla-estudiantes.csv";
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            <Icon name="download" size={16} />
            Descargar plantilla
          </button>
        </div>
        <div
          data-name="Importación / Área de carga masiva"
          className="upload-zone big-upload"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file && /\.(csv|xlsx)$/i.test(file.name)) choose(file.name);
          }}
        >
          <span
            data-name="Institución · Importación masiva / Icono de carga"
            className="upload-icon"
          >
            <Icon name={filename ? "file" : "upload"} size={29} />
          </span>
          <h3 data-name="Institución · Importación masiva / Subtítulo">
            {filename || "Cada registro es parte de una historia"}
          </h3>
          <p data-name="Institución · Importación masiva / Descripción">
            {filename
              ? "Archivo seleccionado · Vista previa de demostración"
              : "Arrastra tu archivo aquí o selecciónalo desde tu equipo."}
          </p>
          <Button variant="secondary" icon="plus" onClick={() => input.current?.click()}>
            {filename ? "Cambiar archivo" : "Seleccionar archivo"}
          </Button>
          <input
            data-name="Institución · Importación masiva / Campo"
            ref={input}
            type="file"
            accept=".csv,.xlsx"
            onChange={(e) => {
              if (e.target.files?.[0]) choose(e.target.files[0].name);
            }}
          />
          <small data-name="Institución · Importación masiva / Texto auxiliar · CSV o XLSX · Máximo 20 MB · Hasta 5,000 registros">
            CSV o XLSX · Máximo 20 MB · Hasta 5,000 registros
          </small>
        </div>
        {!filename && (
          <button
            data-name="Institución · Importación masiva / Botón · Explorar con un archivo de ejemplo"
            className="text-link sample-file"
            onClick={() => choose("registros_pucmm_octubre_2026.csv")}
          >
            Explorar con un archivo de ejemplo
            <Icon name="arrow" size={15} />
          </button>
        )}
      </div>
      {filename && (
        <div
          data-name="Institución · Importación masiva / Resultado de importación"
          className="import-results"
        >
          <SectionHeading title="Un vistazo antes de continuar" />
          <Info icon="help">
            Vista previa de demostración: los resultados de abajo son datos de ejemplo, no un
            análisis de tu archivo. No se almacena ni se envía información.
          </Info>
          <div
            data-name="Institución · Importación masiva / Indicadores de validación"
            className="import-stat-grid"
          >
            {[
              {
                label: "Válidos",
                n: "142",
                tone: "green",
                icon: "check",
                text: "Listos para importar",
              },
              {
                label: "Rechazados",
                n: "6",
                tone: "red",
                icon: "alert",
                text: "Necesitan una corrección",
              },
              {
                label: "Duplicados",
                n: "2",
                tone: "amber",
                icon: "refresh",
                text: "Ya existen en el sistema",
              },
            ].map((s) => (
              <div
                data-name="Institución · Importación masiva / Tarjeta · 02"
                className={`card import-stat import-${s.tone}`}
                key={s.label}
              >
                <span
                  data-name="Institución · Importación masiva / Contenedor de icono"
                  className={`square-icon ${s.tone}-icon`}
                >
                  <Icon name={s.icon} size={21} />
                </span>
                <div data-name="Institución · Importación masiva / Grupo · 02">
                  <span data-name="Institución · Importación masiva / Texto">{s.label}</span>
                  <strong data-name="Institución · Importación masiva / Texto destacado">
                    {s.n}
                  </strong>
                  <small data-name="Institución · Importación masiva / Texto auxiliar">
                    {s.text}
                  </small>
                </div>
              </div>
            ))}
          </div>
          <div data-name="Tabla / Contenedor" className="card table-card">
            <div
              data-name="Institución · Importación masiva / Encabezado de tabla · 02"
              className="table-header"
            >
              <h2 data-name="Institución · Importación masiva / Título de sección · Registros que necesitan atención">
                Registros que necesitan atención
              </h2>
              <Badge tone="red" icon="alert">
                8 observaciones
              </Badge>
            </div>
            <div
              data-name="Institución · Importación masiva / Tabla desplazable"
              className="table-scroll"
            >
              <table data-name="Institución · Importación masiva / Tabla">
                <thead data-name="Institución · Importación masiva / Encabezado de tabla · 03">
                  <tr data-name="Institución · Importación masiva / Fila">
                    <th data-name="Institución · Importación masiva / Columna · Fila">Fila</th>
                    <th data-name="Institución · Importación masiva / Columna · Estudiante">
                      Estudiante
                    </th>
                    <th data-name="Institución · Importación masiva / Columna · Campo">Campo</th>
                    <th data-name="Institución · Importación masiva / Columna · Observación">
                      Observación
                    </th>
                    <th data-name="Institución · Importación masiva / Columna · Estado">Estado</th>
                  </tr>
                </thead>
                <tbody data-name="Institución · Importación masiva / Cuerpo de tabla">
                  {[
                    [
                      "12",
                      "Ana Lucía Díaz",
                      "Correo electrónico",
                      "El formato del correo no es válido.",
                    ],
                    [
                      "28",
                      "Pedro Luis Núñez",
                      "Calificación",
                      "El valor debe estar entre 0 y 100.",
                    ],
                    ["47", "Carolina Méndez", "Programa", "El código de programa no existe."],
                    ["63", "Miguel Ángel Reyes", "Documento", "Falta el número de documento."],
                    ["81", "Sofía Castillo", "Fecha de emisión", "Usa el formato DD/MM/AAAA."],
                    ["102", "Andrés Jiménez", "Créditos", "El valor debe ser un número positivo."],
                    ["119", "Daniela Cruz", "Registro", "Este registro ya está importado."],
                    ["138", "Rafael Peralta", "Registro", "Este registro ya está importado."],
                  ].map((r, i) => (
                    <tr data-name="Institución · Importación masiva / Fila · 02" key={r[0]}>
                      <td data-name="Institución · Importación masiva / Celda">
                        <span
                          data-name="Institución · Importación masiva / Número de fila"
                          className="row-number"
                        >
                          {r[0]}
                        </span>
                      </td>
                      <td data-name="Institución · Importación masiva / Celda · 02">
                        <strong data-name="Institución · Importación masiva / Texto destacado · 02">
                          {r[1]}
                        </strong>
                      </td>
                      <td data-name="Institución · Importación masiva / Celda · 03">{r[2]}</td>
                      <td data-name="Institución · Importación masiva / Celda · 04">{r[3]}</td>
                      <td data-name="Institución · Importación masiva / Celda · 05">
                        <Badge
                          tone={i > 5 ? "amber" : "red"}
                          icon={i > 5 ? "refresh" : "alert"}
                          small
                        >
                          {i > 5 ? "Duplicado" : "Rechazado"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div
            data-name="Institución · Importación masiva / Confirmación de importación"
            className="import-final"
          >
            <p data-name="Institución · Importación masiva / Descripción · Solo se importarán los 142 registros válidos de ejemplo.">
              <Icon name="shield" size={16} />
              Solo se importarán los 142 registros válidos de ejemplo.
            </p>
            <Button
              icon={imported ? "check" : "upload"}
              disabled={imported}
              onClick={() => setImported(true)}
            >
              {imported
                ? "142 registros importados · Simulación"
                : "Simular importación de 142 registros"}
            </Button>
          </div>
          {imported && (
            <Info icon="check" tone="green">
              La simulación se completó correctamente. No se han creado registros reales.
            </Info>
          )}
        </div>
      )}
    </>
  );
}

function Guardian({ notify }) {
  const [minor, setMinor] = useState(0);
  const [approved, setApproved] = useState([]);
  const [modal, setModal] = useState(null);
  const people = [
    {
      name: "Sofía Fernández",
      age: "15 años",
      initials: "SF",
      school: "Liceo Federico Henríquez y Carvajal",
      course: "4.º de secundaria",
    },
    {
      name: "Diego Fernández",
      age: "11 años",
      initials: "DF",
      school: "Colegio Santa Teresa",
      course: "6.º de primaria",
    },
  ];
  const p = people[minor];
  const authorizationId = minor * 10;
  return (
    <>
      <PageTitle
        title="Su futuro, con tu apoyo"
        description="Acompaña la historia académica de quienes más quieres."
      >
        <Badge icon="shield">Tutoría verificada</Badge>
      </PageTitle>
      <SectionHeading title="Mis representados" />
      <div data-name="Tutor legal / Selector de menores" className="minor-grid">
        {people.map((person, i) => (
          <button
            data-name="Tutor legal / Tarjeta"
            key={person.name}
            className={`card minor-card ${minor === i ? "minor-selected" : ""}`}
            onClick={() => setMinor(i)}
          >
            <span data-name="Tutor legal / Texto" className={`minor-avatar minor-${i}`}>
              {person.initials}
            </span>
            <div data-name="Tutor legal / Grupo">
              <h2 data-name="Tutor legal / Título de sección">{person.name}</h2>
              <p data-name="Tutor legal / Descripción">
                {person.age} <span data-name="Tutor legal / Texto · ·">·</span> {person.course}
              </p>
              <small data-name="Tutor legal / Texto auxiliar">{person.school}</small>
            </div>
            <span data-name="Tutor legal / Indicador de menor seleccionado" className="minor-radio">
              {minor === i && <Icon name="check" size={14} />}
            </span>
          </button>
        ))}
      </div>
      <div data-name="Tutor legal / Aviso de representación legal" className="guardian-banner">
        <span data-name="Tutor legal / Contenedor de icono" className="square-icon">
          <Icon name="shield" size={23} />
        </span>
        <div data-name="Tutor legal / Grupo · 02">
          <h3 data-name="Tutor legal / Subtítulo · Estás acompañando a">
            Estás acompañando a {p.name.split(" ")[0]}
          </h3>
          <p data-name="Tutor legal / Descripción · Tu autorización ayuda a proteger sus registros y su privacidad.">
            Tu autorización ayuda a proteger sus registros y su privacidad.
          </p>
        </div>
        <Badge icon="user" tone="blue">
          Tutora legal
        </Badge>
      </div>
      <SectionHeading title="Autorizaciones pendientes" />
      <div data-name="Tutor legal / Tarjeta de autorización" className="card authorization-card">
        <span data-name="Tutor legal / Contenedor de icono · 02" className="square-icon lilac-icon">
          <Icon name="share" size={24} />
        </span>
        <div data-name="Tutor legal / Detalles de autorización" className="authorization-text">
          <h3 data-name="Tutor legal / Subtítulo · Compartir certificado de estudios">
            Compartir certificado de estudios
          </h3>
          <p data-name="Tutor legal / Descripción · quiere compartir su certificado con el programa de becas del MINERD.">
            {p.name} quiere compartir su certificado con el programa de becas del MINERD.
          </p>
          <div
            data-name="Tutor legal / Vigencia y documentos autorizados"
            className="authorization-meta"
          >
            <span data-name="Tutor legal / Texto · Vigencia de 7 días">
              <Icon name="calendar" size={14} />
              Vigencia de 7 días
            </span>
            <span data-name="Tutor legal / Texto · 1 documento">
              <Icon name="file" size={14} />1 documento
            </span>
          </div>
        </div>
        {approved.includes(authorizationId) ? (
          <Badge icon="check">Autorizada</Badge>
        ) : (
          <Button onClick={() => setModal(authorizationId)}>
            Revisar autorización
            <Icon name="arrow" size={16} />
          </Button>
        )}
      </div>
      <section data-name="Tutor legal / Solicitudes del representado" className="guardian-requests">
        <SectionHeading title={`Solicitudes de ${p.name.split(" ")[0]}`} />
        <div data-name="Tabla / Contenedor" className="card table-card">
          <div data-name="Tutor legal / Tabla desplazable" className="table-scroll">
            <table data-name="Tutor legal / Tabla">
              <thead data-name="Tutor legal / Encabezado de tabla">
                <tr data-name="Tutor legal / Fila">
                  <th data-name="Tutor legal / Columna · Referencia">Referencia</th>
                  <th data-name="Tutor legal / Columna · Servicio">Servicio</th>
                  <th data-name="Tutor legal / Columna · Institución">Institución</th>
                  <th data-name="Tutor legal / Columna · Estado">Estado</th>
                  <th data-name="Tutor legal / Columna · Último movimiento">Último movimiento</th>
                </tr>
              </thead>
              <tbody data-name="Tutor legal / Cuerpo de tabla">
                <tr data-name="Tutor legal / Fila · 02">
                  <td data-name="Tutor legal / Celda · SF-2026-00" className="reference-text">
                    SF-2026-00{minor ? "385" : "412"}
                  </td>
                  <td data-name="Tutor legal / Celda">
                    <strong data-name="Tutor legal / Texto destacado · Certificado de estudios">
                      Certificado de estudios
                    </strong>
                  </td>
                  <td data-name="Tutor legal / Celda · 02">
                    {minor ? "Colegio Santa Teresa" : "Liceo F. Henríquez y Carvajal"}
                  </td>
                  <td data-name="Tutor legal / Celda · 03">
                    <Badge tone="amber" icon="clock">
                      En revisión
                    </Badge>
                  </td>
                  <td data-name="Tutor legal / Celda · 20 oct. 2026">20 oct. 2026</td>
                </tr>
                <tr data-name="Tutor legal / Fila · 03">
                  <td data-name="Tutor legal / Celda · SF-2026-003" className="reference-text">
                    SF-2026-003{minor ? "42" : "78"}
                  </td>
                  <td data-name="Tutor legal / Celda · 04">
                    <strong data-name="Tutor legal / Texto destacado · Récord de notas">
                      Récord de notas
                    </strong>
                  </td>
                  <td data-name="Tutor legal / Celda · 05">
                    {minor ? "Colegio Santa Teresa" : "Liceo F. Henríquez y Carvajal"}
                  </td>
                  <td data-name="Tutor legal / Celda · 06">
                    <Badge icon="check">Disponible</Badge>
                  </td>
                  <td data-name="Tutor legal / Celda · 14 oct. 2026">14 oct. 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Info icon="lock">
        Los registros de tus representados solo se comparten con tu autorización. Tu vínculo de
        tutoría está verificado.
      </Info>
      {modal !== null && (
        <Modal title="Una autorización con propósito" onClose={() => setModal(null)}>
          <p data-name="Tutor legal / Descripción · ¿Autorizas que comparta su certificado de estudios con el ?">
            ¿Autorizas que <strong data-name="Tutor legal / Texto destacado">{p.name}</strong>{" "}
            comparta su certificado de estudios con el{" "}
            <strong data-name="Tutor legal / Texto destacado · programa de becas del MINERD">
              programa de becas del MINERD
            </strong>
            ?
          </p>
          <dl data-name="Tutor legal / Lista de detalles" className="detail-list">
            <div data-name="Tutor legal / Grupo · 03">
              <dt data-name="Tutor legal / Nombre del dato · Propósito">Propósito</dt>
              <dd data-name="Tutor legal / Valor del dato · Solicitud de beca académica">
                Solicitud de beca académica
              </dd>
            </div>
            <div data-name="Tutor legal / Grupo · 04">
              <dt data-name="Tutor legal / Nombre del dato · Vigencia">Vigencia</dt>
              <dd data-name="Tutor legal / Valor del dato · 7 días">7 días</dd>
            </div>
            <div data-name="Tutor legal / Grupo · 05">
              <dt data-name="Tutor legal / Nombre del dato · Información incluida">
                Información incluida
              </dt>
              <dd data-name="Tutor legal / Valor del dato · Certificado de estudios">
                Certificado de estudios
              </dd>
            </div>
          </dl>
          <Info icon="lock">La cédula y los datos de contacto no se compartirán.</Info>
          <div data-name="Tutor legal / Acciones del formulario" className="wizard-actions">
            <Button variant="secondary" onClick={() => setModal(null)}>
              Ahora no
            </Button>
            <Button
              icon="check"
              onClick={() => {
                setApproved([...approved, modal]);
                setModal(null);
                notify("Autorización confirmada en la demostración.");
              }}
            >
              Autorizar acceso
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}

function InstitutionOther({ page, notify }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  if (page === "reports")
    return (
      <>
        <PageTitle
          title="El impacto de cada paso"
          description="Una mirada a la gestión académica de tu institución."
        />
        <div
          data-name="Institución · Gestión académica / Resumen de resultados"
          className="result-summary"
        >
          {[
            ["Documentos emitidos", "328"],
            ["Tiempo promedio", "3.2 días"],
            ["Solicitudes resueltas", "96%"],
          ].map(([label, n]) => (
            <div data-name="Institución · Gestión académica / Tarjeta" className="card" key={label}>
              <span data-name="Institución · Gestión académica / Texto">{label}</span>
              <strong data-name="Institución · Gestión académica / Texto destacado">{n}</strong>
              <Badge icon="check">Este semestre</Badge>
            </div>
          ))}
        </div>
        <div data-name="Reportes / Tarjeta del gráfico" className="card report-card">
          <h2 data-name="Institución · Gestión académica / Título de sección · Documentos emitidos por mes">
            Documentos emitidos por mes
          </h2>
          <p data-name="Institución · Gestión académica / Descripción · Julio – octubre de 2026">
            Julio – octubre de 2026
          </p>
          <div
            data-name="Institución · Gestión académica / Gráfico de documentos emitidos"
            className="bar-chart"
          >
            {[
              ["Julio", 55],
              ["Agosto", 85],
              ["Septiembre", 68],
              ["Octubre", 100],
            ].map(([month, v]) => (
              <div data-name="Institución · Gestión académica / Grupo" key={month}>
                <strong data-name="Institución · Gestión académica / Texto destacado · 02">
                  {Math.round(Number(v) * 1.4)}
                </strong>
                <span
                  data-name="Institución · Gestión académica / Texto · 02"
                  style={{ height: `${Number(v) * 2}px` }}
                />
                <small data-name="Institución · Gestión académica / Texto auxiliar">{month}</small>
              </div>
            ))}
          </div>
        </div>
        <Info icon="chart">
          Los indicadores mostrados son datos de ejemplo para explorar el portal institucional.
        </Info>
      </>
    );
  return (
    <>
      <PageTitle
        title={page === "students" ? "Historias que crecen contigo" : "Documentos con respaldo"}
        description={
          page === "students"
            ? "Consulta los estudiantes vinculados a tu institución."
            : "Credenciales emitidas y verificables por tu institución."
        }
      />
      <div data-name="Institución · Gestión académica / Barra de herramientas" className="toolbar">
        <div
          data-name="Institución · Gestión académica / Campo de búsqueda"
          className="input-search"
        >
          <Icon name="search" size={17} />
          <input
            data-name="Institución · Gestión académica / Campo · Buscar en registros"
            aria-label="Buscar en registros"
            placeholder={page === "students" ? "Buscar estudiante..." : "Buscar documento..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div data-name="Tabla / Contenedor" className="card table-card">
        <div
          data-name="Institución · Gestión académica / Tabla desplazable"
          className="table-scroll"
        >
          <table data-name="Institución · Gestión académica / Tabla">
            <thead data-name="Institución · Gestión académica / Encabezado de tabla">
              <tr data-name="Institución · Gestión académica / Fila">
                <th data-name="Institución · Gestión académica / Columna">
                  {page === "students" ? "Estudiante" : "Documento"}
                </th>
                <th data-name="Institución · Gestión académica / Columna · 02">
                  {page === "students" ? "Programa" : "Titular"}
                </th>
                <th data-name="Institución · Gestión académica / Columna · Estado">Estado</th>
                <th data-name="Institución · Gestión académica / Columna · 03" />
              </tr>
            </thead>
            <tbody data-name="Institución · Gestión académica / Cuerpo de tabla">
              {inboxRows
                .filter((r) => `${r[1]} ${r[4]}`.toLowerCase().includes(search.toLowerCase()))
                .map((r) => (
                  <tr data-name="Institución · Gestión académica / Fila · 02" key={r[0]}>
                    <td data-name="Institución · Gestión académica / Celda">
                      <strong data-name="Institución · Gestión académica / Texto destacado · 03">
                        {page === "students" ? r[1] : r[4]}
                      </strong>
                      <small data-name="Institución · Gestión académica / Texto auxiliar · 02">
                        {r[0]}
                      </small>
                    </td>
                    <td data-name="Institución · Gestión académica / Celda · 02">
                      {page === "students" ? r[3] : r[1]}
                    </td>
                    <td data-name="Institución · Gestión académica / Celda · 03">
                      <Badge
                        icon={page === "students" ? "user" : "shield"}
                        tone={page === "students" ? "blue" : "green"}
                      >
                        {page === "students" ? "Vinculado" : "Oficial verificado"}
                      </Badge>
                    </td>
                    <td data-name="Institución · Gestión académica / Celda · 04">
                      <Button variant="ghost" onClick={() => setSelected(r[1])}>
                        Ver detalle
                        <Icon name="chevron" size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      {selected && (
        <Modal title={selected} onClose={() => setSelected(null)}>
          <Info icon="shield">Registro vinculado y verificado por PUCMM.</Info>
          <dl
            data-name="Institución · Gestión académica / Lista de detalles"
            className="detail-list"
          >
            <div data-name="Institución · Gestión académica / Grupo · 02">
              <dt data-name="Institución · Gestión académica / Nombre del dato · Programa">
                Programa
              </dt>
              <dd data-name="Institución · Gestión académica / Valor del dato">
                {inboxRows.find((r) => r[1] === selected)?.[3]}
              </dd>
            </div>
            <div data-name="Institución · Gestión académica / Grupo · 03">
              <dt data-name="Institución · Gestión académica / Nombre del dato · Identificador">
                Identificador
              </dt>
              <dd data-name="Institución · Gestión académica / Valor del dato · SF-••••-">
                SF-••••-{selected === "María Fernández" ? "4F2A" : "8B31"}
              </dd>
            </div>
            <div data-name="Institución · Gestión académica / Grupo · 04">
              <dt data-name="Institución · Gestión académica / Nombre del dato · Institución">
                Institución
              </dt>
              <dd data-name="Institución · Gestión académica / Valor del dato · PUCMM">PUCMM</dd>
            </div>
          </dl>
          <Button
            onClick={() => {
              notify("Ficha consultada en la demostración.");
              setSelected(null);
            }}
          >
            Listo
          </Button>
        </Modal>
      )}
    </>
  );
}

function Profile({
  navigate,
  portal,
  setPortal,
  usuario,
}) {
  return (
    <>
      <PageTitle
        title="Tu espacio, a tu manera"
        description="Tus datos y tu seguridad, siempre a la mano."
      />
      <div data-name="Perfil / Área de perfil" className="profile-layout">
        <div data-name="Perfil / Tarjeta de identidad" className="card profile-card">
          <span data-name="Perfil / Avatar del perfil" className="profile-large-avatar">
          {portal === "guardian" ? "LF" : portal === "institution" ? "PU" :  usuario?.nombre?.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase() || "US"}
          </span>
          <h2 data-name="Perfil / Título de sección">
            {portal === "guardian"
              ? "Laura Fernández"
              : portal === "institution"
                ? "Registro PUCMM"
                : usuario?.nombre || "Usuario"}
          </h2>
          <p data-name="Perfil / Descripción">
            {portal === "student"
              ? usuario?.identificador_unico || "Sin asignar"
              : portal === "guardian"
                ? "Tutora legal verificada"
                : "Administrador institucional"}
          </p>
          <Badge>Identidad verificada</Badge>
          <dl data-name="Perfil / Lista de detalles" className="detail-list">
            <div data-name="Perfil / Grupo">
              <dt data-name="Perfil / Nombre del dato · Correo electrónico">Correo electrónico</dt>
              <dd data-name="Perfil / Valor del dato">
                {usuario?.correo || "Sin correo registrado"}
              </dd>
            </div>
            <div data-name="Perfil / Grupo · 02">
              <dt data-name="Perfil / Nombre del dato · Teléfono">Teléfono</dt>
              <dd data-name="Perfil / Valor del dato ">{usuario?.telefono || "Sin teléfono registrado"}</dd>
            </div>
            <div data-name="Perfil / Grupo · 03">
              <dt data-name="Perfil / Nombre del dato · País">País</dt>
              <dd data-name="Perfil / Valor del dato · República Dominicana">
                República Dominicana
              </dd>
            </div>
          </dl>
        </div>
        <div data-name="Perfil / Opciones del perfil" className="profile-options">
          <div data-name="Perfil / Tarjeta · 02" className="card">
            <h2 data-name="Perfil / Título de sección · Privacidad y seguridad">
              Privacidad y seguridad
            </h2>
            {[
              { label: "Accesos compartidos", icon: "lock", page: "access" },
              { label: "Solicitar rectificación", icon: "edit", page: "rectification" },
              { label: "Notificaciones", icon: "bell", page: "notifications" },
            ].map((o) => (
              <button
                data-name="Perfil / Acción del perfil"
                className="profile-option"
                key={o.label}
                onClick={() => navigate(o.page)}
              >
                <Icon name={o.icon} />
                <span data-name="Perfil / Texto">{o.label}</span>
                <Icon name="chevron" size={16} />
              </button>
            ))}
          </div>
          <div data-name="Perfil / Opciones de demostración" className="card prototype-options">
            <h2 data-name="Perfil / Título de sección · Explora el prototipo">
              Explora el prototipo
            </h2>
            <p data-name="Perfil / Descripción · Todos los datos son ficticios. No se realizan trámites ni se almacenan documentos.">
              Todos los datos son ficticios. No se realizan trámites ni se almacenan documentos.
            </p>
            <Button variant="secondary" icon="user" onClick={() => navigate("register")}>
              Probar el registro
            </Button>
            <Button variant="secondary" icon="building" onClick={() => setPortal("institution")}>
              Portal institucional
            </Button>
            <Button variant="secondary" icon="users" onClick={() => setPortal("guardian")}>
              Portal de tutor legal
            </Button>
            <Button variant="ghost" icon="qr" onClick={() => navigate("verify")}>
              Verificación pública por QR
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function App() {
  const publicParam = new URLSearchParams(window.location.search).get("verificar");
  const [usuario, setUsuario] = useState(null);
  const [page, setPage] = useState(publicParam ? "verify" : "register");
  const [portal, setPortal] = useState("student");
  const [credential, setCredential] = useState(0);
  const [toast, setToast] = useState("");
  const [revoked, setRevoked] = useState(false);
  const [shares, setShares] = useState([]);
  const [headerSearch, setHeaderSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const mainRef = useRef(null);


  useEffect(() => {
    const idGuardado = localStorage.getItem("expediente_usuario_id");
    if (idGuardado) {
      obtenerUsuarioPorId(idGuardado)
      .then((u) => {
        setUsuario(u);
        if (!publicParam) setPage("home");
      })
      .catch(() => localStorage.removeItem("expediente_usuario_id"));
    }
  }, []);
  const navigate = (next) => {
    setPage(next);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.scrollTo(0, 0);
  };
  const changePortal = (p) => {
    setPortal(p);
    navigate(p === "institution" ? "inbox" : p === "guardian" ? "guardian" : "home");
  };
  const notify = (s) => setToast(s);
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  const onCredential = (i) => {
    setCredential(i);
    navigate("detail");
  };
  if (page === "register")
    return (
      <Registration
        onComplete={(nuevoUsuario) => {
          setUsuario(nuevoUsuario);
          navigate("home");
          notify(`¡Bienvenida/o, ${nuevoUsuario.nombre.split(" ")[0]}! Tu billetera está lista.`);
        }}
        onExit={() => navigate("home")}
      />
    );
  if (page.startsWith("verify"))
    return (
      <PublicVerification
        key={page}
        initialStatus={
          page === "verify-revoked" || revoked || publicParam === "revocado"
            ? "revoked"
            : publicParam === "alterado"
              ? "altered"
              : publicParam === "no-verificable"
                ? "unknown"
                : "valid"
        }
        onExit={() => navigate("access")}
      />
    );
  const labels = {
    home: "Inicio",
    credentials: "Mi expediente",
    trajectory: "Mi expediente",
    results: "Mi expediente",
    detail: "Mi expediente",
    requests: "Mis solicitudes",
    "new-request": "Nueva solicitud",
    tracking: "Seguimiento de solicitud",
    share: "Compartir documentos",
    access: "Accesos compartidos",
    profile: "Mi perfil",
    notifications: "Notificaciones",
    rectification: "Rectificación",
    inbox: "Solicitudes",
    imports: "Importación masiva",
    guardian: "Mis representados",
    students: "Estudiantes",
    documents: "Documentos",
    reports: "Reportes",
  };
  let content;
  if (page === "home") content = <Dashboard navigate={navigate} onCredential={onCredential} usuario={usuario} />;
  else if (["credentials", "trajectory", "results"].includes(page))
    content = (
      <Records
        key={`${page}-${submittedSearch}`}
        page={page}
        navigate={navigate}
        onCredential={onCredential}
        initialQuery={submittedSearch}
      />
    );
  else if (page === "detail")
    content = <CredentialDetail index={credential} navigate={navigate} notify={notify} />;
  else if (page === "requests") content = <Requests navigate={navigate} />;
  else if (page === "new-request") content = <NewRequest navigate={navigate} usuario={usuario} />;
  else if (page === "tracking") content = <Tracking navigate={navigate} />;
  else if (page === "share")
    content = <Share navigate={navigate} onCreated={(r) => setShares([...shares, r])} />;
  else if (page === "access")
    content = (
      <Access
        navigate={navigate}
        revoked={revoked}
        onRevoke={() => {
          setRevoked(true);
          notify("Acceso revocado. Tus documentos siguen protegidos.");
        }}
        shares={shares}
      />
    );
  else if (page === "rectification") content = <Rectification navigate={navigate} />;
  else if (page === "notifications") content = <Notifications navigate={navigate} />;
  else if (page === "profile")
    content = <Profile navigate={navigate} portal={portal} setPortal={changePortal} usuario={usuario} />;
  else if (page === "inbox") content = <InstitutionInbox notify={notify} />;
  else if (page === "imports") content = <BulkImport />;
  else if (page === "guardian") content = <Guardian notify={notify} />;
  else content = <InstitutionOther page={page} notify={notify} />;
  return (
    <div
      data-name={`Pantalla / ${portal === "institution" ? "Institución" : portal === "guardian" ? "Tutor legal" : "Estudiante"} / ${labels[page] || page}`}
      className={`app-shell portal-${portal}`}
    >
      <Sidebar navigate={navigate} onPortal={changePortal} page={page} portal={portal} usuario={usuario} />
      <div data-name="Aplicación / Espacio de trabajo" className="app-body">
        <header data-name="Aplicación / Barra superior" className="topbar">
          <div data-name="Aplicación / Ruta de navegación" className="desktop-breadcrumb">
            <span data-name="Aplicación / Texto">
              {portal === "institution"
                ? "Portal institucional"
                : portal === "guardian"
                  ? "Portal del tutor"
                  : "Mi espacio"}
            </span>
            <Icon name="chevron" size={13} />
            <strong data-name="Aplicación / Texto destacado">{labels[page]}</strong>
          </div>
          <button
            data-name="Aplicación / Marca móvil"
            className="mobile-brand"
            onClick={() => navigate("home")}
          >
            <Logo />
          </button>
          <div data-name="Aplicación / Herramientas superiores" className="topbar-right">
            <form
              data-name="Aplicación / Búsqueda global"
              className="header-search"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmittedSearch(headerSearch);
                navigate(portal === "institution" ? "students" : "credentials");
              }}
            >
              <Icon name="search" size={17} />
              <input
                data-name="Aplicación / Campo · Buscar en mi expediente"
                aria-label="Buscar en mi expediente"
                placeholder="Buscar en mi expediente"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
              />
              <span data-name="Aplicación / Texto · ⌘ K">⌘ K</span>
            </form>
            <span data-name="Aplicación / Separador de herramientas" className="topbar-divider" />
            <button
              data-name="Aplicación / Botón · Ver notificaciones"
              className={`icon-button notification-button ${page === "notifications" ? "is-active" : ""}`}
              aria-label="Ver notificaciones"
              onClick={() => navigate("notifications")}
            >
              <Icon name="bell" size={21} />
              <i data-name="Aplicación / Decoración" />
            </button>
            <button
              data-name="Aplicación / Botón · Ver mi perfil"
              className="top-avatar avatar"
              aria-label="Ver mi perfil"
              onClick={() => navigate("profile")}
            >
              {portal === "institution" ? "PU" : portal === "guardian" ? "LF" : "MF"}
            </button>
            <button
              data-name="Aplicación / Botón · Cambiar de portal"
              className="mobile-portal-button icon-button"
              aria-label="Cambiar de portal"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <Icon name="dots" size={22} />
            </button>
          </div>
          {mobileMenu && (
            <div data-name="Aplicación / Menú de portales" className="mobile-portal-menu">
              <strong data-name="Aplicación / Texto destacado · Explorar portales">
                Explorar portales
              </strong>
              <button
                data-name="Aplicación / Botón · Estudiante"
                onClick={() => changePortal("student")}
              >
                <Icon name="user" />
                Estudiante
              </button>
              <button
                data-name="Aplicación / Botón · Institución"
                onClick={() => changePortal("institution")}
              >
                <Icon name="building" />
                Institución
              </button>
              <button
                data-name="Aplicación / Botón · Tutor legal"
                onClick={() => changePortal("guardian")}
              >
                <Icon name="users" />
                Tutor legal
              </button>
              <button
                data-name="Aplicación / Botón · Probar registro"
                onClick={() => navigate("register")}
              >
                <Icon name="plus" />
                Probar registro
              </button>
            </div>
          )}
        </header>
        <main
          data-name={`Contenido / ${labels[page] || page}`}
          className="main-content"
          ref={mainRef}
        >
          {content}
        </main>
      </div>
      {portal === "student" ? (
        <nav data-name="Aplicación / Navegación inferior" className="bottom-nav">
          {navItems.map((n) => (
            <button
              data-name="Aplicación / Botón"
              key={n.id}
              className={
                page === n.id ||
                (n.id === "credentials" && ["detail", "trajectory", "results"].includes(page)) ||
                (n.id === "requests" && ["new-request", "tracking"].includes(page)) ||
                (n.id === "share" && page === "access")
                  ? "selected"
                  : ""
              }
              onClick={() => navigate(n.id)}
            >
              <Icon name={n.icon} size={21} />
              <span data-name="Aplicación / Texto · 02">{n.label}</span>
            </button>
          ))}
        </nav>
      ) : (
        <nav
          data-name="Aplicación / Navegación inferior · 02"
          className="bottom-nav portal-bottom-nav"
        >
          <button
            data-name="Aplicación / Opción seleccionada"
            onClick={() => navigate(portal === "institution" ? "inbox" : "guardian")}
            className="selected"
          >
            <Icon name={portal === "institution" ? "file" : "users"} />
            {portal === "institution" ? "Solicitudes" : "Representados"}
          </button>
          {portal === "institution" && (
            <button
              data-name="Aplicación / Botón · Importaciones"
              onClick={() => navigate("imports")}
            >
              <Icon name="upload" />
              Importaciones
            </button>
          )}
          <button
            data-name="Aplicación / Botón · Mi billetera"
            onClick={() => changePortal("student")}
          >
            <Icon name="wallet" />
            Mi billetera
          </button>
          <button data-name="Aplicación / Botón · Perfil" onClick={() => navigate("profile")}>
            <Icon name="user" />
            Perfil
          </button>
        </nav>
      )}
      {toast && (
        <div data-name="Aplicación / Confirmación temporal" className="toast" role="status">
          <span data-name="Aplicación / Texto · 03">
            <Icon name="check" size={16} />
          </span>
          {toast}
          <button
            data-name="Aplicación / Botón · Cerrar notificación"
            aria-label="Cerrar notificación"
            onClick={() => setToast("")}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
