import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { loginUsuario, registrarUsuario } from "../../services/usuariosService";

export default function Login() {
  const { iniciarSesion } = useApp();

  const [modo, setModo] = useState("login"); // "login" | "register"
  const [tipoUsuario, setTipoUsuario] = useState("student"); // "student" | "institution"
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const esInstitucion = tipoUsuario === "institution";

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!correo.trim() || !password.trim()) {
      setError("Completa tu correo y contraseña.");
      return;
    }

    if (modo === "register" && !nombre.trim()) {
      setError(
        esInstitucion
          ? "Escribe el nombre de la institución."
          : "Escribe tu nombre completo."
      );
      return;
    }

    try {
      setCargando(true);
      let userData;

      if (modo === "register") {
        userData = await registrarUsuario({
          nombre,
          correo,
          password,
          rol: tipoUsuario,
        });
      } else {
        userData = await loginUsuario(correo, password, tipoUsuario);
      }

      iniciarSesion(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        background: "#f8fafc",
        padding: "20px",
      }}
    >
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "430px",
          padding: "32px 28px",
          background: "#ffffff",
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)",
        }}
      >
        {/* Marca */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              background: "#172143",
              color: "#ffffff",
              fontWeight: 800,
              fontSize: "0.95rem",
              display: "grid",
              placeItems: "center",
            }}
          >
            eu
          </span>
          <strong style={{ fontSize: "1.15rem", color: "#0f172a" }}>
            Expediente único
          </strong>
        </div>

        <h1 style={{ fontSize: "1.45rem", margin: "0 0 6px", color: "#0f172a" }}>
          {modo === "login" ? "Bienvenido de vuelta" : "Crear nueva cuenta"}
        </h1>
        <p style={{ margin: "0 0 20px", color: "#64748b", fontSize: "0.92rem" }}>
          {esInstitucion
            ? "Accede al portal institucional para gestionar y emitir constancias."
            : "Accede a tu billetera académica personal y solicita tus documentos."}
        </p>

        {/* Selector de tipo de usuario */}
        <div style={{ marginBottom: "18px" }}>
          <label
            style={{
              display: "block",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "#334155",
              marginBottom: "6px",
            }}
          >
            Tipo de usuario
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
              padding: "4px",
              borderRadius: "10px",
              background: "#f1f5f9",
              border: "1px solid #e2e8f0",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setTipoUsuario("student");
                setError("");
              }}
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                border: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                background: tipoUsuario === "student" ? "#172143" : "transparent",
                color: tipoUsuario === "student" ? "#ffffff" : "#475569",
                transition: "all 0.15s ease",
              }}
            >
              Estudiante
            </button>
            <button
              type="button"
              onClick={() => {
                setTipoUsuario("institution");
                setError("");
              }}
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                border: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                background:
                  tipoUsuario === "institution" ? "#172143" : "transparent",
                color: tipoUsuario === "institution" ? "#ffffff" : "#475569",
                transition: "all 0.15s ease",
              }}
            >
              Institución
            </button>
          </div>
        </div>

        <form onSubmit={manejarSubmit}>
          {modo === "register" && (
            <div style={{ marginBottom: "14px" }}>
              <label
                htmlFor="login-nombre"
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#334155",
                  marginBottom: "6px",
                }}
              >
                {esInstitucion ? "Nombre de la institución" : "Nombre completo"}
              </label>
              <input
                id="login-nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={cargando}
                placeholder={
                  esInstitucion
                    ? "Ej. PUCMM - Registro Académico"
                    : "Ej. Jasiel Ignacio Taveras"
                }
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>
          )}

          <div style={{ marginBottom: "14px" }}>
            <label
              htmlFor="login-correo"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              Correo electrónico
            </label>
            <input
              id="login-correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              disabled={cargando}
              placeholder={
                esInstitucion
                  ? "registro@institucion.edu.do"
                  : "estudiante@correo.com"
              }
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "0.95rem",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label
              htmlFor="login-password"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={cargando}
              placeholder="••••••••"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "0.95rem",
                boxSizing: "border-box",
              }}
            />
          </div>

          {error && (
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: "0.85rem",
                marginBottom: "16px",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            style={{
              width: "100%",
              padding: "11px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#172143",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "0.95rem",
              cursor: cargando ? "not-allowed" : "pointer",
              opacity: cargando ? 0.75 : 1,
            }}
          >
            {cargando
              ? "Procesando..."
              : modo === "login"
                ? `Entrar como ${esInstitucion ? "Institución" : "Estudiante"}`
                : `Registrar ${esInstitucion ? "Institución" : "Estudiante"}`}
          </button>
        </form>

        <div
          style={{
            marginTop: "18px",
            paddingTop: "16px",
            borderTop: "1px solid #e2e8f0",
            textAlign: "center",
            fontSize: "0.88rem",
            color: "#64748b",
          }}
        >
          {modo === "login" ? (
            <>
              ¿Aún no tienes cuenta?{" "}
              <button
                type="button"
                onClick={() => {
                  setModo("register");
                  setError("");
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2563eb",
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                Regístrate aquí
              </button>
            </>
          ) : (
            <>
              ¿Ya tienes cuenta?{" "}
              <button
                type="button"
                onClick={() => {
                  setModo("login");
                  setError("");
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2563eb",
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                Inicia sesión
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}