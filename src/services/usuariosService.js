import { supabase } from "./supabaseClient"; // <-- Mantén tu ruta actual si se llama distinto

export const INSTITUCIONES_BASE = [
  "PUCMM",
  "INTEC",
  "UNIBE",
  "UASD",
  "UNPHU",
];

export async function obtenerInstituciones() {
  try {
    const { data, error } = await supabase
      .from("usuarios")
      .select("nombre, rol")
      .eq("rol", "institution");

    if (error) {
      console.error("Error cargando instituciones:", error.message);
      return [...INSTITUCIONES_BASE];
    }

    const combinadas = [...INSTITUCIONES_BASE];
    const vistas = new Set(combinadas.map((n) => n.trim().toLowerCase()));

    (data || []).forEach((u) => {
      const nombreLimpio = (u.nombre || "").trim();
      const clave = nombreLimpio.toLowerCase();
      if (nombreLimpio && !vistas.has(clave)) {
        vistas.add(clave);
        combinadas.push(nombreLimpio);
      }
    });

    return combinadas;
  } catch (err) {
    console.error("Error inesperado cargando instituciones:", err);
    return [...INSTITUCIONES_BASE];
  }
}

export async function verificarUsuarioExistente(...criterios) {
  const valores = criterios
    .filter((v) => v !== undefined && v !== null && String(v).trim() !== "")
    .map((v) => String(v).trim().toLowerCase());

  if (valores.length === 0) return null;

  const { data, error } = await supabase.from("usuarios").select("*");

  if (error) {
    throw new Error("Error al verificar usuario: " + error.message);
  }

  const encontrado = (data || []).find((u) => {
    const campos = [
      u.correo,
      u.email,
      u.identificacion,
      u.cedula,
      u.matricula,
    ]
      .filter(Boolean)
      .map((c) => String(c).trim().toLowerCase());

    return valores.some((val) => campos.includes(val));
  });

  return encontrado || null;
}

export async function loginUsuario(correo, password, rolSeleccionado = null) {
  const correoLimpio = correo.trim().toLowerCase();
  const claveLimpia = password.trim();

  const { data, error } = await supabase.from("usuarios").select("*");

  if (error) {
    throw new Error("Error al conectar con la base de datos: " + error.message);
  }

  const encontrado = (data || []).find((u) => {
    const emailDb = (u.correo || u.email || "").trim().toLowerCase();
    const passDb = String(u.contrasena || u.password || u.clave || "").trim();
    return emailDb === correoLimpio && passDb === claveLimpia;
  });

  if (!encontrado) {
    throw new Error("Correo o contraseña incorrectos.");
  }

  if (rolSeleccionado && encontrado.rol && encontrado.rol !== rolSeleccionado) {
    const rolReal =
      encontrado.rol === "institution" ? "Institución" : "Estudiante";
    throw new Error(
      `Esta cuenta pertenece al portal de ${rolReal}. Cambia el tipo de usuario arriba.`
    );
  }

  if (rolSeleccionado && !encontrado.rol) {
    await supabase
      .from("usuarios")
      .update({ rol: rolSeleccionado })
      .eq("id", encontrado.id);
    encontrado.rol = rolSeleccionado;
  }

  return encontrado;
}

export async function registrarUsuario(
  datosONombre,
  correoArg,
  passwordArg,
  rolArg = "student"
) {
  const esObjeto = typeof datosONombre === "object" && datosONombre !== null;

  const nombreLimpio = (
    esObjeto ? datosONombre.nombre : datosONombre || ""
  ).trim();
  const correoLimpio = (
    esObjeto ? datosONombre.correo || datosONombre.email : correoArg || ""
  )
    .trim()
    .toLowerCase();
  const claveLimpia = String(
    esObjeto
      ? datosONombre.contrasena || datosONombre.password || datosONombre.clave
      : passwordArg || ""
  ).trim();
  const rolFinal = (esObjeto ? datosONombre.rol : rolArg) || "student";

  let { data, error } = await supabase
    .from("usuarios")
    .insert([
      {
        nombre: nombreLimpio,
        correo: correoLimpio,
        contrasena: claveLimpia,
        rol: rolFinal,
      },
    ])
    .select()
    .single();

  if (error && error.code === "42703") {
    const retry = await supabase
      .from("usuarios")
      .insert([
        {
          nombre: nombreLimpio,
          email: correoLimpio,
          password: claveLimpia,
          rol: rolFinal,
        },
      ])
      .select()
      .single();

    data = retry.data;
    error = retry.error;
  }

  if (error) {
    throw new Error("No se pudo crear la cuenta: " + error.message);
  }

  return data;
}