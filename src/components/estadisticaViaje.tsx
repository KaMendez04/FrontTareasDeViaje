import React from 'react';
import type { Estadisticas } from '../model/tareaType';

interface EstadisticasViajeProps {
  estadisticas: Estadisticas;
}

const EstadisticasViaje: React.FC<EstadisticasViajeProps> = ({ estadisticas }) => {
  return (
    <div className="estadisticas-container">
      <div className="estadistica-card">
        <span className="estadistica-icon">📋</span>
        <div>
          <h3 className="estadistica-number">{estadisticas.total}</h3>
          <p className="estadistica-label">Total</p>
        </div>
      </div>
      
      <div className="estadistica-card">
        <span className="estadistica-icon">✅</span>
        <div>
          <h3 className="estadistica-number completadas">{estadisticas.completadas}</h3>
          <p className="estadistica-label">Completadas</p>
        </div>
      </div>
      
      <div className="estadistica-card">
        <span className="estadistica-icon">⏰</span>
        <div>
          <h3 className="estadistica-number pendientes">{estadisticas.pendientes}</h3>
          <p className="estadistica-label">Pendientes</p>
        </div>
      </div>
    </div>
  );
};

export default EstadisticasViaje;