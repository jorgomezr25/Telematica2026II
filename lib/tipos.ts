// Estructura de public/data/*.json (la genera generar_notas_web.py).

export interface CursoIndice {
  id: string;
  titulo: string;
  archivo: string;
}

export interface Componente {
  corte: number;
  nombre: string;
  fecha?: string;
  max: number;
  peso: number;
}

export interface Corte {
  corte: number;
  nombre: string;
  max: number;
  nota?: string;
}

export interface Sesion {
  fecha: string;
  tema: string;
}

/** P = presente, R = retardo, F = ausente, J = falta justificada, null = sin registro. */
export type EstadoAsistencia = "P" | "R" | "F" | "J" | null;

export interface RegistroCifrado {
  s: string; // sal (base64)
  iv: string; // vector de inicialización (base64)
  ct: string; // texto cifrado AES-GCM (base64)
}

export interface Curso {
  id: string;
  curso: string;
  programa: string;
  grupo: string;
  periodo: string;
  profesor: string;
  escala: number;
  nota_minima: number;
  aviso: string;
  actualizado: string;
  componentes: Componente[];
  cortes: Corte[];
  sesiones?: Sesion[];
  asistencia_nota?: string;
  estadisticas: {
    n: number;
    componentes: (number | null)[];
    cortes: (number | null)[];
    definitiva: number | null;
    asistencia?: number | null;
  };
  kdf: { alg: string; iteraciones: number };
  registros: Record<string, RegistroCifrado>;
}

// Contenido descifrado del registro de un estudiante.
export interface NotasEstudiante {
  codigo: string;
  nombre: string;
  componentes: (number | null)[];
  cortes: (number | null)[];
  puntos: number;
  definitiva: number;
  asistencia?: EstadoAsistencia[];
}
