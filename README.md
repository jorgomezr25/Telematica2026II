# Telematica2026II · notas y asistencia (Next.js)

Telemática, grupo 1, periodo 2026II · Ingeniería Electrónica · Universidad del Magdalena. Escala de 0 a 500 puntos sin decimales; se aprueba con 300.

Listado de notas y asistencia por código estudiantil, sin nombres. Al hacer clic en un código se ve el detalle (cortes, actividades y asistencia por clase). Cada estudiante tiene enlace directo: `/#<código>`.

## Estructura
```
app/            layout, página y estilos (App Router)
components/     Consulta (listado), Resultado (detalle) y Asistencia
lib/            tipos y formato de números
public/data/    cursos.json (índice) y un JSON por curso (sin nombres)
next.config.mjs cabeceras: noindex, seguridad y sin caché en /data
```

## Desarrollo
```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Despliegue en Vercel
Importar el repositorio (Framework Preset: Next.js, valores por defecto). Cada push a `main` publica la versión nueva.

## Actualizar notas
Los JSON de `public/data/` los genera el script del profesor a partir del libro de Excel. Nunca incluyen nombres. Para agregar un curso basta un nuevo JSON: aparece un selector cuando hay más de uno.

La nota oficial es la registrada en AYRE.
