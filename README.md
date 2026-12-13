# Web Profesional de Psicología (Astro + Tailwind CSS)

Sitio web diseñado siguiendo la estructura editorial cálida de [psikia.webflow.io](https://psikia.webflow.io/), preparado para lanzar rápidamente con **una psicóloga** y escalar sin cambios de arquitectura cuando se integren más profesionales.

## Comandos principales

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor local de desarrollo (http://localhost:4321)
npm run check    # Verificación de tipos TypeScript y colecciones Astro
npm run build    # Genera el sitio estático final en dist/
npm test         # Comprueba los archivos de dist/ después de compilar
npm run preview  # Previsualiza la compilación de producción
```

---

## Guía rápida de edición (Pasos 1 al 7)

### 1. Datos centrales de la psicóloga, consultorio y canales (`src/data/site.ts`)
Edita este archivo único para actualizar:
- `brandName`: Nombre comercial o nombre de la psicóloga.
- `whatsapp.phoneE164` y `whatsapp.displayPhone`: Número de WhatsApp con código de país y su formato visible.
- `instagram` queda en `null` hasta que se habilite la cuenta. Luego puedes asignar un objeto con el usuario en `handle` y el enlace completo en `url`.
- `office`: Distrito/zona, dirección acordada del consultorio por horas, referencia y enlace de Google Maps.
- `schedules` y `cancellationPolicy`: Horarios y política de cancelación/reprogramación.
- `seo.googleSiteVerification` y `seo.gaMeasurementId`: Códigos de Google Search Console y Google Analytics 4.

La compilación usa `SITE_URL` y `BASE_PATH` cuando están definidos. Estas variables determinan los enlaces, las URL canónicas, Open Graph, `robots.txt` y `sitemap-index.xml`.

### Vista previa en GitHub Pages

1. En el repositorio de GitHub, selecciona **GitHub Actions** como origen en **Settings → Pages**.
2. El [workflow de Pages](.github/workflows/pages.yml) ejecuta la revisión de tipos, la compilación y las pruebas. Si pasan en la rama predeterminada, sube `dist/` y publica la vista previa.
3. Usa la URL que aparece en el job **Publicar en GitHub Pages**. La compilación de vista previa indica a los buscadores que no indexen sus páginas.

Si cambian la duración, las tarifas o el número aprobado de WhatsApp, actualiza sus valores esperados en [las pruebas del sitio](tests/site.test.mjs).

### 2. Perfil profesional y foto (`src/content/professionals/`)
- Edita `src/content/professionals/shirley-hoyos-cruzado.md` con el nombre real, colegiatura, formación, experiencia y enfoque terapéutico.
- Guarda su fotografía en `public/images/` (por ejemplo `public/images/foto-psicologa.jpg`) y actualiza el campo `photo: "/images/foto-psicologa.jpg"`.

### 3. Cómo agregar otra psicóloga o profesional en el futuro
1. Crea un nuevo archivo `.md` dentro de `src/content/professionals/` (por ejemplo `laura-quispe.md`) copiando la estructura de `shirley-hoyos-cruzado.md` y pon `order: 2`.
2. **Automáticamente**:
   - El menú cambia *"Sobre mí"* por *"Equipo"* (`/profesionales`).
   - La sección de presentación en Inicio pasa de tarjeta individual a grilla de equipo.
   - Se genera su página individual `/profesionales/laura-quispe`.
   - El formulario `/agendar` habilita el selector de profesional.
3. En cada servicio (`src/content/services/*.md`), agrega su slug en `professionalSlugs`.

### 4. Cómo publicar los 2 artículos mensuales (Paso 7)
1. Crea un archivo `.md` en `src/content/articles/titulo-del-articulo.md`.
2. Completa el encabezado YAML (`title`, `description`, `pubDate`, `authorSlug`, `reviewedBySlug`, `tags`, `readingTime`, `coverImage`, `draft: false`).
3. Al hacer build o desplegar, el artículo aparecerá automáticamente en `/articulos`, en Inicio y en `sitemap-index.xml`.

### 5. Checklist de lanzamiento en Google (Paso 6)
1. Conecta tu dominio propio en Cloudflare Pages, Vercel o Netlify bajo tu propia cuenta.
2. Verifica el dominio en **Google Search Console** pegando el código de verificación en `siteConfig.seo.googleSiteVerification`.
3. Envía `https://tu-dominio.com/sitemap-index.xml` en Search Console.
4. Cuando el consultorio presencial esté confirmado y cumpla los requisitos de Google, crea o vincula el **Perfil de Empresa en Google** apuntando a tu web.
