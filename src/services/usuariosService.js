import { supabase } from "./supabaseClient";

export async function registrarUsuario({
  nombre,
  correo,
  telefono,
  tipo_documento,
  numero_documento,
}) {
  // 1. Buscar si ya existe un usuario con el mismo correo o número de documento
  const { data: existente, error: errorBusqueda } = await supabase
    .from("usuarios")
    .select("*")
    .or(`correo.eq."${correo}",numero_documento.eq."${numero_documento}"`)
    .limit(1)
    .maybeSingle();

  if (errorBusqueda) throw errorBusqueda;

  // 2. Si ya existe pero tenía tipo_documento vacío de una prueba anterior, lo completamos
  if (existente) {
    if (!existente.tipo_documento && tipo_documento) {
      const { data: actualizado, error: errorUpdate } = await supabase
        .from("usuarios")
        .update({ tipo_documento })
        .eq("id", existente.id)
        .select()
        .single();

      if (errorUpdate) throw errorUpdate;
      return { ...actualizado, yaExistia: true };
    }
    return { ...existente, yaExistia: true };
  }

  // 3. Si es nuevo, generar su identificador único e insertarlo con todos los campos
  const bloque1 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const bloque2 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const identificador_unico = `SF-${bloque1}-${bloque2}`;

  const { data, error } = await supabase
    .from("usuarios")
    .insert([
      {
        nombre,
        correo,
        telefono,
        tipo_documento,
        numero_documento,
        identificador_unico,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return { ...data, yaExistia: false };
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