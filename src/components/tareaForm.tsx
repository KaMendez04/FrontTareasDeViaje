import { useState, type ChangeEvent, type FormEvent } from "react";
import type { CrearTareaDTO } from "../model/tareaType";


interface TareaFormProps {
  onSubmit: (tarea: CrearTareaDTO) => void;
  onCancel?: () => void;
}

const TareaForm: React.FC<TareaFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<CrearTareaDTO>({
    titulo: '',
    descripcion: '',
    usuarioId: 1
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ titulo: '', descripcion: '', usuarioId: 1 });
  };

  return (
    <form onSubmit={handleSubmit} className="tarea-form">
      <h2 className="form-titulo">Nueva Tarea</h2>
      
      <div className="form-group">
        <label className="form-label">Título *</label>
        <input
          type="text"
          name="titulo"
          value={formData.titulo}
          onChange={handleChange}
          required
          className="form-input"
          placeholder="Ej: Reservar hotel en Madrid"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Descripción</label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          className="form-textarea"
          placeholder="Agrega detalles sobre esta tarea..."
        />
      </div>

      <div className="form-button-group">
        <button type="submit" className="form-btn-submit">
          Crear Tarea
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="form-btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default TareaForm;