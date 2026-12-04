import { supabase } from './supabaseClient';

export async function registrarUsuario(datos) {
  const identificador_unico = `SF-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const { data, error } = await supabase
    .from('usuarios')
    .insert([{ ...datos, identificador_unico }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function obtenerUsuarioPorId(id) {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}