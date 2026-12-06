import { supabase } from './supabaseClient';

export async function obtenerSolicitudes() {
  const { data, error } = await supabase
    .from('solicitudes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function crearSolicitud({ servicio, institucion, programa, solicitante}) {
  const referencia = `SF-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  const { data, error } = await supabase
    .from('solicitudes')
    .insert([
      {
        referencia,
        servicio,
        institucion,
        programa,
        estado: 'En revisión',
        solicitante: usuario?.nombre || "Usuario"
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function actualizarEstadoSolicitud(id, nuevoEstado) {
  const { data, error } = await supabase
    .from('solicitudes')
    .update({ estado: nuevoEstado })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}