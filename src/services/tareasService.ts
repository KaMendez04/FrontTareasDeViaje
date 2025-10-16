import apiAxios from "../api/apiConfig";
import type { CrearTareaDTO, Tarea } from "../model/tareaType";


export const tareasService = {
  
  // GET /api/tareas
  obtenerTodas: async (): Promise<Tarea[]> => {
    const response = await apiAxios.get<Tarea[]>('/tareas');
    return response.data;
  },

  // GET /api/tareas/usuario/:usuarioId
  obtenerPorUsuario: async (usuarioId: number): Promise<Tarea[]> => {
    const response = await apiAxios.get<Tarea[]>(`/tareas/usuario/${usuarioId}`);
    return response.data;
  },

  // GET /api/tareas/:tareaId
  obtenerPorId: async (tareaId: number): Promise<Tarea> => {
    const response = await apiAxios.get<Tarea>(`/tareas/${tareaId}`);
    return response.data;
  },

  // POST /api/tareas
  crear: async (tarea: CrearTareaDTO): Promise<Tarea> => {
    const response = await apiAxios.post<Tarea>('/tareas', {
      titulo: tarea.titulo,
      descripcion: tarea.descripcion,
      usuarioId: tarea.usuarioId,
      completada: false
    });
    return response.data;
  },

  // PUT /api/tareas/:tareaId/completar o PATCH
  completar: async (tareaId: number): Promise<Tarea> => {
    const response = await apiAxios.put<Tarea>(`/tareas/${tareaId}/completar`, {
      completada: true
    });
    return response.data;
  },

  // PUT /api/tareas/:tareaId
  actualizar: async (tareaId: number, datos: Partial<Tarea>): Promise<Tarea> => {
    const response = await apiAxios.put<Tarea>(`/tareas/${tareaId}`, datos);
    return response.data;
  },

  // DELETE /api/tareas/:tareaId
  eliminar: async (tareaId: number): Promise<void> => {
    await apiAxios.delete(`/tareas/${tareaId}`);
  }
};