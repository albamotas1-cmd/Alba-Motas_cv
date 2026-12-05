# Portfolio — Alba Motas Ventura (Vite + React)

Web personal (CV digital + portfolio) en catalán, castellano e inglés.
Se publica en **GitHub Pages** mediante **GitHub Actions**: no necesitas instalar nada en tu ordenador.

## Publicar en GitHub Pages (paso a paso)

1. **Crea un repositorio nuevo** en GitHub (botón *New repository*). Nombre libre, p. ej. `portfolio`. Déjalo vacío (sin README ni .gitignore).
2. **Sube el contenido de esta carpeta** (no el ZIP):
   - Descomprime el ZIP.
   - En la página del repositorio, pulsa *uploading an existing file* y arrastra **todo el contenido** de la carpeta
     (incluida la carpeta oculta `.github`; si tu sistema no la muestra, activa "mostrar archivos ocultos").
   - Pulsa *Commit changes*.
   - Alternativa con Git:
     ```bash
     git init && git add . && git commit -m "Portfolio"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/portfolio.git
     git push -u origin main
     ```
3. **Activa Pages con Actions**: en el repositorio ve a *Settings → Pages* y en **Source** elige **GitHub Actions**.
4. Ve a la pestaña **Actions**: verás el flujo *Deploy to GitHub Pages* ejecutándose (1–2 minutos). Si no arrancó solo, ábrelo y pulsa *Run workflow*.
5. Cuando termine en verde, tu web estará en `https://TU_USUARIO.github.io/portfolio/`.

Cada vez que subas cambios a la rama `main`, la web se vuelve a compilar y publicar sola.

> La ruta base es relativa (`base: './'`), así que funciona igual en `usuario.github.io/repositorio/`
> y en `usuario.github.io` (repositorio llamado `TU_USUARIO.github.io`) sin cambiar nada. La navegación usa `#hash`, no hace falta `404.html`.

## Cosas que puedes editar

| Qué | Dónde |
|---|---|
| Email, teléfono, LinkedIn, foto, **PDF del CV** | `src/data/content.js` → `CONFIG` |
| Textos (CA / ES / EN), proyectos, herramientas | `src/data/content.js` |
| Imágenes | `src/assets/img/` (y se importan en `content.js`) |
| Estilos | `src/styles/global.css` |

**Botón "Descarregar CV":** copia tu PDF en la carpeta `public/` (p. ej. `public/cv-alba-motas.pdf`) y pon `cv:"cv-alba-motas.pdf"` en `CONFIG`. Mientras esté vacío, el botón muestra el aviso "El CV en PDF estarà disponible aviat."

## Probar en local (opcional)

Requiere [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # genera la carpeta dist/
npm run preview   # sirve dist/ para comprobarlo
```

> No abras `dist/index.html` con doble clic (los navegadores bloquean módulos desde `file://`); usa `npm run preview`.

## Estructura

```
├── .github/workflows/deploy.yml   Compilación y despliegue automáticos
├── public/.nojekyll               Evita que GitHub Pages procese el sitio con Jekyll
├── index.html                     Plantilla (fuentes Google Fonts, favicon, metadatos)
├── vite.config.js                 Configuración de Vite (base relativa)
├── package.json
└── src/
    ├── main.jsx · App.jsx
    ├── components/                Header, Hero, About, Experience, Expertise, Education, Contact, Footer, Overlay, CaseStudies…
    ├── hooks/                     useLang (idioma), useRoute (proyectos por #hash), useReveal (animaciones)
    ├── data/content.js            Contenidos y CONFIG
    ├── assets/img/                Imágenes (18)
    └── styles/global.css
```

## Problemas habituales

- **El flujo falla en "Deploy"**: revisa que en *Settings → Pages → Source* esté seleccionado **GitHub Actions**.
- **Pantalla en blanco / 404**: espera a que el flujo termine en verde y recarga con Ctrl+F5.
- **Fuentes**: se cargan de Google Fonts (necesita internet); si no, el navegador usa Helvetica/Arial.
