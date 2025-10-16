import React, { useState } from 'react';
import Navbar from '../components/navbar';
import type { CrearTareaDTO, Filtros, Tarea } from '../model/tareaType';
import { useTareas } from '../hooks/useTarea';
import EstadisticasViaje from '../components/estadisticaViaje';
import TareaForm from '../components/tareaForm';
import FiltrosTareas from '../components/filtrosTarea';
import TareaCard from '../components/tareaCard';

interface HomePageProps {
  usuario: any;
  onLogout: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ usuario, onLogout }) => {
  const { 
    tareas, 
    loading, 
    error, 
    estadisticas, 
    crearTarea, 
    completarTarea, 
    eliminarTarea 
  } = useTareas(usuario?.usuarioId || 1);

  const [mostrarFormulario, setMostrarFormulario] = useState<boolean>(false);
  const [filtros, setFiltros] = useState<Filtros>({
    estado: 'TODAS',
    tipo: 'TODAS',
    busqueda: ''
  });

  const handleCrearTarea = async (nuevaTarea: CrearTareaDTO): Promise<void> => {
    try {
      await crearTarea(nuevaTarea);
      setMostrarFormulario(false);
      alert('✅ Tarea creada exitosamente');
    } catch (err) {
      alert('❌ Error al crear tarea');
    }
  };

  const handleFiltroChange = (campo: string, valor: string): void => {
    setFiltros((prev: any) => ({ ...prev, [campo]: valor }));
  };

  const tareasFiltradas = tareas.filter((tarea: any) => {
    if (filtros.estado === 'PENDIENTES' && tarea.completada) return false;
    if (filtros.estado === 'COMPLETADAS' && !tarea.completada) return false;
    if (filtros.tipo !== 'TODAS' && tarea.tipo !== filtros.tipo) return false;
    if (filtros.busqueda && !tarea.titulo.toLowerCase().includes(filtros.busqueda.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <Navbar usuario={usuario} onLogout={onLogout} />
      <div className="page-container">
        <EstadisticasViaje estadisticas={estadisticas} />
        
        <button 
          onClick={() => setMostrarFormulario(!mostrarFormulario)} 
          className="btn-nueva-tarea"
        >
          {mostrarFormulario ? '❌ Cancelar' : '➕ Nueva Tarea'}
        </button>

        {mostrarFormulario && (
          <TareaForm 
            onSubmit={handleCrearTarea} 
            onCancel={() => setMostrarFormulario(false)} 
          />
        )}

        {!mostrarFormulario && (
          <>
            <FiltrosTareas onFiltroChange={handleFiltroChange} />
            
            {loading && <div className="loading">Cargando tareas...</div>}
            {error && <div className="error">Error: {error}</div>}
            
            {tareasFiltradas.length === 0 ? (
              <div className="empty">
                <p className="empty-title">No hay tareas disponibles</p>
                <p className="empty-subtitle">Crea una nueva tarea para comenzar</p>
              </div>
            ) : (
              tareasFiltradas.map((tarea: Tarea) => (
                <TareaCard
                  key={tarea.tareaId}
                  tarea={tarea}
                  onCompletar={completarTarea}
                  onEliminar={eliminarTarea}
                />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;