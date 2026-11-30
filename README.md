# Calendario de Adviento — 24 días contigo

Proyecto inicial en React + Vite.

## Requisitos
- Node.js 20 o superior

## Ejecutar en local
```bash
npm install
npm run dev
```
Abre la dirección que indique Vite (normalmente http://localhost:5173).

## Personalizar los regalos
Edita el array `gifts` al principio de `src/main.jsx`.

Ejemplo de carta:
```js
{ day: 2, title: 'Una carta para ti', type: 'text', message: 'Te quiero muchísimo...' }
```

Ejemplo de foto:
```js
{ day: 3, title: 'Nuestro recuerdo', type: 'image', media: '/regalos/foto-03.jpg', message: 'Uno de mis días favoritos.' }
```

Ejemplo de vídeo:
```js
{ day: 4, title: 'Un mensaje para ti', type: 'video', media: '/regalos/video-04.mp4', message: 'Dale al play ❤️' }
```

Guarda las fotos y vídeos dentro de `public/regalos/` (crea esa carpeta). Para añadir música, coloca un MP3 llamado `musica-navidad.mp3` directamente dentro de `public/`. El navegador solo reproducirá música después de que ella pulse el botón Música.

## Vista previa
Para probar los días sin esperar a diciembre, crea un archivo `.env.local` con:
```
VITE_PREVIEW_MODE=true
```
En ese modo aparece un control para simular el día del calendario. No publiques la web con la vista previa activada.

## Publicar
Sube el proyecto a un repositorio Git y conéctalo a Vercel. Usa `npm run build` como comando de build y `dist` como directorio de salida.

## Importante sobre el bloqueo
La versión inicial bloquea los días futuros usando la fecha local de Madrid y guarda los regalos abiertos en el navegador. Como es una web estática, un usuario con conocimientos técnicos podría manipular el reloj o el almacenamiento del navegador. Para un bloqueo realmente seguro habría que añadir validación del día en un backend (por ejemplo, Supabase).
