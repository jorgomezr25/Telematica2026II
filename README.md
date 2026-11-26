# Consulta de notas (Next.js)

Cada estudiante consulta sus notas con su código y una clave personal. Los datos están cifrados (AES-256-GCM, llave PBKDF2-SHA256 de 250 000 iteraciones a partir de código + clave) y se descifran solo en el navegador. El repositorio no contiene nombres ni notas en claro.

## Estructura
```
app/            layout, página y estilos (App Router)
components/     Consulta (formulario) y Resultado (cortes y tabla)
lib/            cifrado (WebCrypto), tipos y formato de números
public/data/    cursos.json (índice) y un JSON cifrado por curso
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
Los JSON de `public/data/` los genera el script del profesor a partir del libro de Excel; las claves se guardan fuera del repositorio y nunca se suben. Para agregar un curso basta un nuevo JSON: aparece un selector cuando hay más de uno.

La nota oficial es la registrada en AYRE.
