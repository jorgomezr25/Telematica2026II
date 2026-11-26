# Consulta de notas

Página estática (GitHub Pages) para que los estudiantes consulten sus notas con su código y una clave personal.

- Los datos de cada estudiante están cifrados con AES-256-GCM; la llave se deriva con PBKDF2-SHA256 (250 000 iteraciones) a partir del código y la clave personal. El repositorio no contiene nombres ni notas en claro.
- `data/cursos.json` lista los cursos disponibles; cada curso tiene su archivo en `data/`.
- Los archivos de datos y las claves se generan fuera del repositorio con el script del profesor. Las claves nunca se suben.
- La nota oficial es la registrada en AYRE.

## Despliegue en Vercel
Importar el repositorio con Framework Preset **Other**, sin comando de build y con la raíz como directorio de salida. Cada push a `main` publica la versión nueva.
