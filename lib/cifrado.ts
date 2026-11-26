// Descifrado en el navegador (WebCrypto). Debe coincidir con generar_notas_web.py:
// llave = PBKDF2-SHA256(código + ":" + clave, sal, iteraciones) -> AES-256-GCM.
import type { Curso, NotasEstudiante, RegistroCifrado } from "./tipos";

const deBase64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const texto = new TextEncoder();

export async function idRegistro(cursoId: string, codigo: string): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", texto.encode(`${cursoId}|${codigo}`));
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

async function descifrar(reg: RegistroCifrado, codigo: string, clave: string, iteraciones: number) {
  const base = await crypto.subtle.importKey("raw", texto.encode(`${codigo}:${clave}`), "PBKDF2", false, ["deriveKey"]);
  const llave = await crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: deBase64(reg.s), iterations: iteraciones },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const plano = await crypto.subtle.decrypt({ name: "AES-GCM", iv: deBase64(reg.iv) }, llave, deBase64(reg.ct));
  return JSON.parse(new TextDecoder().decode(plano)) as NotasEstudiante;
}

/** Devuelve las notas del estudiante o null si el código o la clave no son válidos. */
export async function consultar(curso: Curso, codigoBruto: string, claveBruta: string): Promise<NotasEstudiante | null> {
  const codigo = codigoBruto.replace(/\s/g, "");
  const clave = claveBruta.trim().toUpperCase();
  const reg = curso.registros[await idRegistro(curso.id, codigo)];
  if (!reg) return null;
  try {
    return await descifrar(reg, codigo, clave, curso.kdf.iteraciones);
  } catch {
    return null;
  }
}
