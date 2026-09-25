# Portafolio profesional

Página única en español con React, TypeScript, CSS y Vite. Sin dependencias nuevas.

## Desarrollo

```sh
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## Personalización

Edita `src/data/portfolio.ts`:

- `name`, `introduction`, `about`, `approach` y `contactDescription` contienen textos de ejemplo.
- Cambia `showDraftLabel` a `false` después de personalizar tu biografía.
- En `contact`, reemplaza `null` por tu correo (sin `mailto:`), URL completas de GitHub y LinkedIn y la ruta real del CV. Los valores pendientes no generan enlaces.
- Para el CV, añade el archivo real a `public/cv.pdf` y configura `cv: '/cv.pdf'`. Comprueba el archivo antes de publicar.
- Añade a `projects` únicamente proyectos reales con `id`, `title`, `description`, `technologies` y opcionalmente `url`. Las tarjetas sustituyen automáticamente al estado vacío.
- `technologies` contiene las categorías y tecnologías; no representa niveles de dominio ni experiencia acreditada.

Los textos de interfaz están en `src/App.tsx`; los estilos globales en `src/index.css` y los del portafolio en `src/App.css`. Personaliza también el título inicial y la descripción de `index.html`. El título de la pestaña toma el nombre configurado al cargar React.

## Vercel

Importa el repositorio con el preset Vite, comando de compilación `npm run build` y directorio de salida `dist`. La navegación por anclas no requiere reglas de redirección. No se necesitan variables de entorno ni backend.

## Accesibilidad

Incluye enlace para saltar al contenido, secciones semánticas, foco visible, menú móvil con `aria-expanded` y cierre con Escape o al salir del menú, y respeto a `prefers-reduced-motion`.
