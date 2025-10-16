import { useState, useEffect } from 'react';
import { tareasService } from '../services/tareasService';
import type { CrearTareaDTO, Estadisticas, Tarea } from '../model/tareaType';

export const useTareas = (usuarioId: number = 1) => {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const cargarTareas = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tareasService.obtenerPorUsuario(usuarioId);
      setTareas(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarTareas();
  }, [usuarioId]);

  const crearTarea = async (nuevaTarea: CrearTareaDTO) => {
    setLoading(true);
    try {
      const tareaCreada = await tareasService.crear({
        ...nuevaTarea,
        usuarioId: usuarioId
      });
      setTareas(prev => [...prev, tareaCreada]);
      return tareaCreada;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const completarTarea = async (id: number) => {
    try {
      await tareasService.completar(id);
      setTareas(prev => prev.map(t => t.tareaId === id ? { ...t, completada: true } : t));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const eliminarTarea = async (id: number) => {
    try {
      await tareasService.eliminar(id);
      setTareas(prev => prev.filter(t => t.tareaId !== id));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const estadisticas: Estadisticas = {
    total: tareas.length,
    completadas: tareas.filter(t => t.completada).length,
    pendientes: tareas.filter(t => !t.completada).length,
  };

  return {
    tareas,
    loading,
    error,
    estadisticas,
    crearTarea,
    completarTarea,
    eliminarTarea,
    recargarTareas: cargarTareas
  };
};