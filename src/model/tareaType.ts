export interface Tarea {
  tareaId: number | null;
  titulo: string;
  descripcion: string;
  completada: boolean;
  usuarioId: number | null;
}

export interface CrearTareaDTO {
  titulo: string;
  descripcion: string;
  usuarioId: number;
}

export interface Estadisticas {
  total: number;
  completadas: number;
  pendientes: number;
}

export interface Filtros {
  estado: 'TODAS' | 'PENDIENTES' | 'COMPLETADAS';
  tipo: 'TODAS';
  busqueda: string;
}