import { supabase } from './supabaseClient.js';

export async function obtenerExpedientes() {
  const { data, error } = await supabase
    .from('expedientes')
    .select('*');

  if (error) throw error;
  return data;
}

export async function crearExpediente(nuevoExpediente) {
  const { data, error } = await supabase
    .from('expedientes')
    .insert([nuevoExpediente])
    .select();

  if (error) throw error;
  return data;
}