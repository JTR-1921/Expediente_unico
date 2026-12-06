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

/* Caja informativa (Info) */
.info-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin: 14px 0;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-size: 0.875rem;
  line-height: 1.45;
}

.info-banner svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: #172143;
}

/* Botones (Button) */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 20px;
  border-radius: 14px;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn.full-width {
  display: flex;
  width: 100%;
  margin-top: 12px;
}

.btn-primary {
  background: #172143;
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background: #223061;
}

.btn-secondary {
  background: #f1f5f9;
  color: #172143;
  border-color: #cbd5e1;
}

.btn-secondary:hover:not(:disabled) {
  background: #e2e8f0;
}

.btn-ghost {
  background: transparent;
  color: #475569;
}

.btn-ghost:hover:not(:disabled) {
  background: #f1f5f9;
  color: #0f172a;
}

.btn-danger {
  background: #fef2f2;
  color: #dc2626;
  border-color: #fecaca;
}

.btn-danger:hover:not(:disabled) {
  background: #fee2e2;
}

/* Etiquetas de estado (Badge / StatusBadge) */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}

.badge-small {
  padding: 2px 8px;
  font-size: 0.75rem;
}

.tone-green {
  background: #dcfce7;
  color: #15803d;
}

.tone-amber {
  background: #fef3c7;
  color: #b45309;
}

.tone-blue {
  background: #dbeafe;
  color: #1d4ed8;
}

.tone-red {
  background: #fee2e2;
  color: #b91c1c;
}

.tone-gray {
  background: #f1f5f9;
  color: #475569;
}

/* Ventana modal (Modal) */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}

.modal-card {
  width: 100%;
  max-width: 440px;
  padding: 24px;
  background: #ffffff;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}