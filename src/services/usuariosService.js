import { supabase } from "./supabaseClient";

export async function verificarUsuarioExistente({ correo, numero_documento }) {
  const filtros = [];
  if (correo) filtros.push(`correo.ilike."${correo.trim()}"`);
  if (numero_documento) filtros.push(`numero_documento.eq."${numero_documento.trim()}"`);

  if (filtros.length === 0) return null;

  const { data, error } = await supabase
    .from("usuarios")
    .select("id, correo, numero_documento")
    .or(filtros.join(","))
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function registrarUsuario({
  nombre,
  correo,
  telefono,
  contrasena,
  tipo_documento,
  numero_documento,
}) {
  if (!contrasena || contrasena.trim().length < 6) {
    throw new Error("Debes crear una contraseña válida de al menos 6 caracteres.");
  }

  const existente = await verificarUsuarioExistente({ correo, numero_documento });

  if (existente) {
    const err = new Error(
      "Ya existe una cuenta con este correo o número de documento. Inicia sesión para continuar."
    );
    err.code = "USUARIO_EXISTENTE";
    throw err;
  }

  const bloque1 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const bloque2 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const identificador_unico = `SF-${bloque1}-${bloque2}`;

  const { data, error } = await supabase
    .from("usuarios")
    .insert([
      {
        nombre: nombre.trim(),
        correo: correo.trim().toLowerCase(),
        telefono: telefono.trim(),
        contrasena,
        tipo_documento,
        numero_documento: numero_documento.trim(),
        identificador_unico,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function iniciarSesion({ correo, contrasena }) {
  if (!correo?.trim() || !contrasena) {
    throw new Error("Ingresa tu correo electrónico y tu contraseña.");
  }

  const { data: usuario, error } = await supabase
    .from("usuarios")
    .select("*")
    .ilike("correo", correo.trim())
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  if (!usuario) {
    throw new Error("No encontramos ninguna cuenta registrada con ese correo.");
  }

  if (!usuario.contrasena) {
    throw new Error(
      "Esta cuenta de prueba no tiene contraseña asignada. Configúrala en Supabase o crea una cuenta nueva."
    );
  }

  if (usuario.contrasena !== contrasena) {
    throw new Error("La contraseña ingresada es incorrecta.");
  }

  return usuario;
}

export async function obtenerUsuarioPorId(id) {
  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}