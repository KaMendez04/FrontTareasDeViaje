export interface Usuario {
  usuarioId: number;
  nombre: string;
  email: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  nombre: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  usuario: Usuario;
  mensaje: string;
}