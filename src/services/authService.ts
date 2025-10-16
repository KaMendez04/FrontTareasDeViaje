import apiAxios from '../api/apiConfig';

export const authService = {
  
  login: async (email: string, password: string) => {
    const response = await apiAxios.post('/auth/login', { email, password });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('usuario');
  },

  getUsuarioActual: () => {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  },

  guardarUsuario: (usuario: any) => {
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }
};