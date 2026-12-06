import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { registrarUsuario, verificarUsuarioExistente } from "../../services/usuariosService";
import { primerNombre } from "../../utils/formato";
import { Badge, Button, Field, Icon, Info, Logo, Stepper } from "../../components/ui";

export default function Registration() {
  const { setUsuario, navigate, notify } = useApp();

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [docType, setDocType] = useState("Cédula");
  const [docNumber, setDocNumber] = useState("");
  const [file, setFile] = useState("");
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(45);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (step !== 2 || seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, step]);

  const ultimosCuatro = phone.replace(/\D/g, "").slice(-4) || "0000";

  const manejarRegistro = async (e) => {
    e.preventDefault();

    try {
      setGuardando(true);

      // Validar en el Paso 1 si el correo ya tiene cuenta
      if (step === 0) {
        const yaExiste = await verificarUsuarioExistente({ correo: email });
        if (yaExiste) {
          notify("Este correo ya está registrado. Te redirigimos al inicio de sesión.");
          navigate("login");
          return;
        }
        setStep(1);
        return;
      }

      // Validar en el Paso 2 si el documento ya tiene cuenta
      if (step === 1) {
        const yaExiste = await verificarUsuarioExistente({ numero_documento: docNumber });
        if (yaExiste) {
          notify("Este documento ya está vinculado a una cuenta. Inicia sesión para entrar.");
          navigate("login");
          return;
        }
        setStep(2);
        return;
      }

      // Paso 3: Crear usuario nuevo en Supabase
      const nuevoUsuario = await registrarUsuario({
        nombre: name.trim(),
        correo: email.trim(),
        telefono: phone.trim(),
        contrasena: password,
        tipo_documento: docType,
        numero_documento: docNumber.trim(),
      });

      localStorage.setItem("expediente_usuario_id", nuevoUsuario.id);
      setUsuario(nuevoUsuario);
      navigate("home");
      notify(`¡Bienvenida/o, ${primerNombre(nuevoUsuario.nombre)}! Tu billetera está lista.`);
    } catch (err) {
      if (err.code === "USUARIO_EXISTENTE") {
        notify(err.message);
        navigate("login");
      } else {
        alert("Error al registrar usuario: " + err.message);
      }
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="registration-layout">
      <div className="registration-brand">
        <Logo light />
        <div>
          <span className="eyebrow">TU ESFUERZO MERECE LLEGAR MÁS LEJOS</span>
          <h1>
            Tu historia.
            <br />
            Tu futuro.
            <br />
            <span>En tus manos.</span>
          </h1>
          <p>
            Una billetera para tus logros.
            <br />
            Todas las puertas que aún están por abrir.
          </p>
          <div className="registration-illustration">
            <div className="floating-file">
              <Icon name="cap" size={40} />
              <span>Una historia de posibilidades.</span>
              <Badge>Oficial verificado</Badge>
            </div>
          </div>
        </div>
        <span className="registration-copyright">
          Expediente único · Tu historia, siempre contigo.
        </span>
      </div>

      <div className="registration-content">
        <button type="button" className="back-link" onClick={() => navigate("login")}>
          <Icon name="arrow" size={16} />
          Ya tengo una cuenta · Iniciar sesión
        </button>

        <div className="registration-mobile-logo">
          <Logo />
        </div>

        <form onSubmit={manejarRegistro}>
          <Stepper labels={["Tu información", "Tu identidad", "Tu seguridad"]} current={step} />
          <span className="eyebrow">PASO {step + 1} DE 3</span>
          <h1>
            {step === 0
              ? "Tu futuro empieza aquí"
              : step === 1
                ? "Pongámosle nombre a tu historia"
                : "Una capa más de seguridad"}
          </h1>
          <p>
            {step === 0
              ? "Crea tu billetera académica. Lo que has logrado merece estar contigo."
              : step === 1
                ? "Verifica tu identidad para vincular tus registros de forma segura."
                : `Ingresa el código de 6 dígitos enviado a tu teléfono terminado en ${ultimosCuatro}.`}
          </p>

          {step === 0 && (
            <>
              <Field label="Nombre completo">
                <input
                  autoComplete="name"
                  required
                  placeholder="Ej. Juan Pérez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>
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
              <Field label="Teléfono celular">
                <input
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+1 (809) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Field>
              <Field label="Crea una contraseña" hint="Mínimo 6 caracteres para iniciar sesión luego.">
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>
              <Info icon="lock">
                Tu cédula solo sirve para vincular tus registros. Nunca será tu contraseña.
              </Info>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Tipo de documento">
                <select value={docType} onChange={(e) => setDocType(e.target.value)}>
                  <option value="Cédula">Cédula</option>
                  <option value="Pasaporte">Pasaporte</option>
                  <option value="Acta de nacimiento">Acta de nacimiento</option>
                </select>
              </Field>
              <Field label="Número de documento">
                <input
                  required
                  placeholder="000-0000000-0"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </Field>
              <Field label="Foto del documento">
                <label className="upload-zone">
                  <Icon name="upload" size={26} />
                  <strong>{file || "Toca para subir una foto"}</strong>
                  <span>JPG, PNG o PDF · Hasta 10 MB</span>
                  <input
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
              <p className="resend-text">
                {seconds ? (
                  `Podrás reenviar el código en 00:${String(seconds).padStart(2, "0")}`
                ) : (
                  <button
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

          <Button type="submit" className="full-width" disabled={guardando}>
            {step === 2
              ? guardando
                ? "Registrando..."
                : "Verificar y crear cuenta"
              : guardando
                ? "Verificando..."
                : "Continuar"}
            <Icon name="arrow" size={17} />
          </Button>
          {step > 0 && (
            <Button variant="ghost" className="full-width" onClick={() => setStep(step - 1)}>
              Volver al paso anterior
            </Button>
          )}
          <p className="terms" style={{ marginTop: "18px", textAlign: "center", fontSize: "14px", color: "#6b7280" }}>
            ¿Ya tienes una cuenta?{" "}
            <button
              type="button"
              className="inline-link"
              onClick={() => navigate("login")}
              
            >
              Inicia sesión aquí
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