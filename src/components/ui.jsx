import { useEffect, useRef } from "react";
import QRCode from "qrcode";

const ICON_PATHS = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M16 12h5" />
      <circle cx="16" cy="12" r="1" fill="currentColor" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  folder: (
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
      <path d="M10.3 20a2 2 0 0 0 3.4 0" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 5 5L20 7" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  shield: (
    <>
      <path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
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
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </>
  ),
  activity: <path d="M3 12h4l3-7 4 14 3-7h4" />,
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 4.8.8c0 1.7-2.3 2.2-2.3 3.7M12 17h.01" />
    </>
  ),
  cap: (
    <>
      <path d="M2 10 12 5l10 5-10 5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </>
  ),
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
      <path d="M4 19a2 2 0 0 1 2-2h13" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M10 14 20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
    </>
  ),
  upload: (
    <>
      <path d="M12 15V4M7 9l5-5 5 5M5 20h14" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  dots: (
    <>
      <circle cx="5" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="19" cy="12" r="1.5" fill="currentColor" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14a4.5 4.5 0 0 1 4 4.5" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  link: (
    <>
      <path d="M10 14a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11 5.8" />
      <path d="M14 10a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1L13 18.2" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.5-4.5L3 9" />
      <path d="M3 4v5h5M4 13a8 8 0 0 0 14.5 4.5L21 15" />
      <path d="M21 20v-5h-5" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2" />
    </>
  ),
};

export function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name] || ICON_PATHS.file}
    </svg>
  );
}

export function Badge({ children, tone = "green", icon, small = false }) {
  return (
    <span className={`badge badge-${tone} tone-${tone} ${small ? "badge-sm badge-small" : ""}`}>
      {icon && <Icon name={icon} size={small ? 12 : 14} />}
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    Presentada: { tone: "blue", icon: "file" },
    Asignada: { tone: "blue", icon: "user" },
    "En revisión": { tone: "amber", icon: "clock" },
    Aprobada: { tone: "green", icon: "check" },
    Emitida: { tone: "green", icon: "shield" },
    Disponible: { tone: "green", icon: "check" },
    Rechazada: { tone: "red", icon: "close" },
    Cancelada: { tone: "red", icon: "close" },
  };
  
  const cfg = map[status] || { tone: "gray", icon: "clock" };
  return (
    <Badge tone={cfg.tone} icon={cfg.icon} small>
      {status}
    </Badge>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  icon,
  type = "button",
  className = "",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`.trim()}
    >
      {icon && <Icon name={icon} size={17} />}
      {children}
    </button>
  );
}

export function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <small className="field-hint">{hint}</small>}
    </label>
  );
}

export function Info({ children, icon = "shield" }) {
  return (
    <div className="info-box info-banner">
      <Icon name={icon} size={17} />
      <span>{children}</span>
    </div>
  );
}

export function Logo({ light = false }) {
  return (
    <span className={`logo brand-logo ${light ? "light logo-light" : ""}`}>
      <span className="logo-mark brand-mark">
        e<span>u</span>
      </span>
      <span className="logo-text brand-text">
        Expediente <strong>único</strong>
      </span>
    </span>
  );
}

export function SectionHeading({ title, link, onClick }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {link && (
        <button type="button" className="text-link" onClick={onClick}>
          {link}
          <Icon name="arrow" size={15} />
        </button>
      )}
    </div>
  );
}

export function PageTitle({ title, description, back, children }) {
  return (
    <div className="page-intro">
      <div>
        {back && (
          <button type="button" className="back-link" onClick={back}>
            <Icon name="arrow" size={16} />
            Volver
          </button>
        )}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="intro-actions">{children}</div>}
    </div>
  );
}

export function RecordTabs({ page, navigate }) {
  const tabs = [
    { id: "credentials", label: "Credenciales", icon: "wallet" },
    { id: "trajectory", label: "Trayectoria", icon: "cap" },
    { id: "results", label: "Resultados", icon: "chart" },
  ];
  return (
    <div className="tabs">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={page === t.id ? "selected" : ""}
          onClick={() => navigate(t.id)}
        >
          <Icon name={t.icon} size={16} />
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function QR({ onClick, value }) {
  const canvasRef = useRef(null);
  const url = value || `${window.location.origin}${window.location.pathname}?verificar=valido`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, url, {
      width: 112,
      margin: 1,
      color: { dark: "#172143", light: "#ffffff" },
    }).catch(() => {});
  }, [url]);

  return (
    <button type="button" className="qr-box" onClick={onClick} title="Verificación pública">
      <canvas ref={canvasRef} />
    </button>
  );
}

export function Stepper({ labels, current }) {
  return (
    <div className="stepper">
      {labels.map((label, i) => (
        <div
          key={label}
          className={`step-item step ${i < current ? "done completed" : i === current ? "active current" : ""}`}
        >
          <span className="step-dot step-number">
            {i < current ? <Icon name="check" size={13} /> : i + 1}
          </span>
          <span className="step-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function Success({ title, description, children }) {
  return (
    <div className="card success-card">
      <div className="success-icon">
        <Icon name="check" size={28} />
      </div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}