import type { ChangeEvent } from "react";


interface FiltrosTareasProps {
  onFiltroChange: (campo: string, valor: string) => void;
}

const FiltrosTareas: React.FC<FiltrosTareasProps> = ({ onFiltroChange }) => {
  return (
    <div className="filtros-container">
      <select 
        onChange={(e: ChangeEvent<HTMLSelectElement>) => 
          onFiltroChange('estado', e.target.value)
        }
        className="filtros-select"
      >
        <option value="TODAS">Todas</option>
        <option value="PENDIENTES">Pendientes</option>
        <option value="COMPLETADAS">Completadas</option>
      </select>

      <select 
        onChange={(e: ChangeEvent<HTMLSelectElement>) => 
          onFiltroChange('tipo', e.target.value)
        }
        className="filtros-select"
      >
        <option value="TODAS">Todos los tipos</option>
        <option value="RESERVA">✈️ Reservas</option>
        <option value="COMPRA">🛒 Compras</option>
        <option value="DOCUMENTO">📄 Documentos</option>
      </select>

      <input
        type="text"
        placeholder="Buscar..."
        onChange={(e: ChangeEvent<HTMLInputElement>) => 
          onFiltroChange('busqueda', e.target.value)
        }
        className="filtros-input"
      />
    </div>
  );
};

export default FiltrosTareas;