import { supabase } from "./supabaseClient";

export async function obtenerSolicitudes() {
  const { data, error } = await supabase
    .from("solicitudes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function crearSolicitud({ servicio, institucion, programa, solicitante }) {
  const referencia = `SF-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  const { data, error } = await supabase
    .from("solicitudes")
    .insert([
      {
        referencia,
        servicio,
        institucion,
        programa,
        estado: "En revisión",
        solicitante: solicitante || "Usuario",
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}


export async function actualizarEstadoSolicitud(id, nuevoEstado, observacion = null) {
  const payload = { estado: nuevoEstado };
  if (observacion !== null) {
    payload.observacion = observacion;
  }

  const { data, error } = await supabase
    .from("solicitudes")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error("Error al actualizar el estado: " + error.message);
  }

  return data;
}

export async function emitirConConstancia(id, archivo) {
  let documento_url = null;
  let documento_nombre = null;

  if (archivo) {
    const extension = archivo.name.split(".").pop();
    const rutaUnica = `${id}-${Date.now()}.${extension}`;

    const { error: errorSubida } = await supabase.storage
      .from("constancias")
      .upload(rutaUnica, archivo, {
        cacheControl: "3600",
        upsert: true,
      });

    if (errorSubida) {
      throw new Error("Error al subir el archivo: " + errorSubida.message);
    }

    const { data: urlData } = supabase.storage
      .from("constancias")
      .getPublicUrl(rutaUnica);

    documento_url = urlData.publicUrl;
    documento_nombre = archivo.name;
  }

  const { data, error } = await supabase
    .from("solicitudes")
    .update({
      estado: "Disponible",
      documento_url,
      documento_nombre,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error("Error al actualizar la solicitud: " + error.message);
  }

  return data;
}