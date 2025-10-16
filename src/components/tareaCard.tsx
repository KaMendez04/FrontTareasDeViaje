import React from 'react';
import type { Tarea } from '../model/tareaType';

interface TareaCardProps {
  tarea: Tarea;
  onCompletar: (id: number) => void;
  onEliminar: (id: number) => void;
}

const TareaCard: React.FC<TareaCardProps> = ({ tarea, onCompletar, onEliminar }) => {

  return (
    <div className="tarea-card">
      <div className="tarea-header">
        <input
          type="checkbox"
          checked={tarea.completada}
          onChange={() => tarea.tareaId && onCompletar(tarea.tareaId)}
          className="tarea-checkbox"
        />
        <h3 className={`tarea-titulo ${tarea.completada ? 'completada' : ''}`}>
          {tarea.titulo}
        </h3>
      </div>
      
      <p className="tarea-descripcion">{tarea.descripcion}</p>
      
      <button 
        onClick={() => tarea.tareaId && onEliminar(tarea.tareaId)} 
        className="tarea-btn-eliminar"
      >
        🗑️ Eliminar
      </button>
    </div>
  );
};

export default TareaCard;