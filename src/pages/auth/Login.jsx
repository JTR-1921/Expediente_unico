import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { iniciarSesion } from "../../services/usuariosService";
import { primerNombre } from "../../utils/formato";
import { Badge, Button, Field, Icon, Info, Logo } from "../../components/ui";

export default function Login() {
  const { setUsuario, navigate, notify } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      setCargando(true);
      const usuarioEncontrado = await iniciarSesion({
        correo: email,
        contrasena: password,
      });

      localStorage.setItem("expediente_usuario_id", usuarioEncontrado.id);
      setUsuario(usuarioEncontrado);
      navigate("home");
      notify(`¡Qué bueno verte de nuevo, ${primerNombre(usuarioEncontrado.nombre)}!`);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="registration-layout">
      <div className="registration-brand">
        <Logo light />
        <div>
          <span className="eyebrow">TU HISTORIA SIEMPRE CONTIGO</span>
          <h1>
            Bienvenido
            <br />
            de vuelta a
            <br />
            <span>tu expediente.</span>
          </h1>
          <p>
            Accede a tus credenciales verificadas,
            <br />
            solicitudes y accesos compartidos.
          </p>
          <div className="registration-illustration">
            <div className="floating-file">
              <Icon name="shield" size={40} />
              <span>Acceso protegido y cifrado.</span>
              <Badge>Identidad verificada</Badge>
            </div>
          </div>
        </div>
        <span className="registration-copyright">
          Expediente único · Tu historia, siempre contigo.
        </span>
      </div>

      <div className="registration-content">
        <div className="registration-mobile-logo">
          <Logo />
        </div>

        <form onSubmit={manejarLogin}>
          <span className="eyebrow">INICIO DE SESIÓN</span>
          <h1>Ingresa a tu cuenta</h1>
          <p>Usa el correo electrónico y la contraseña con los que creaste tu billetera.</p>

          <Field label="Correo electrónico">
            <input
              type="email"
              autoComplete="email"
              required
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>

          <Field label="Contraseña">
            <input
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>

          {errorMsg && (
            <Info icon="alert">
              <strong style={{ color: "#b91c1c" }}>{errorMsg}</strong>
            </Info>
          )}

          <Button type="submit" className="full-width" disabled={cargando}>
            {cargando ? "Verificando..." : "Iniciar sesión"}
            <Icon name="arrow" size={17} />
          </Button>

          <p className="terms"  style={{ marginTop: "18px", textAlign: "center", fontSize: "14px", color: "#6b7280" }}>
            
            ¿Aún no tienes tu billetera académica?{" "}
            <button
              type="button"
              className="inline-link"
              onClick={() => navigate("register")}
              
            >
              Crear cuenta nueva
            </button>
          </p>
        </form>

        <div className="secure-caption">
          <Icon name="lock" size={13} />
          Tu información, siempre bajo tu control.
        </div>
      </div>
    </div>
  );
}