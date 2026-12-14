# Brújula Mental · Guía para continuar

Actualizado el 13 de diciembre de 2026.

## Lo próximo al retomar

- [ ] Revisar con Shirley los dos artículos iniciales.
  - [¿Cómo saber si es momento de empezar terapia psicológica?](src/content/articles/como-saber-si-es-momento-de-ir-a-terapia.md)
  - [3 herramientas prácticas para regular un pico de ansiedad en el día a día](src/content/articles/herramientas-practicas-para-regular-la-ansiedad.md)
- [ ] Confirmar el texto final y la atribución de revisión profesional antes del lanzamiento. Los artículos siguen visibles en la vista previa sin sello de revisión.

## Otros pendientes

- [ ] Confirmar qué servicios y modalidades se ofrecen a cada grupo de edad. La presentación general indica atención a niños, adolescentes, jóvenes y adultos.
- [ ] Agregar la dirección, la referencia de acceso y el enlace exacto de Google Maps cuando se confirme el consultorio. Se configuran en `office` dentro de [site.ts](src/data/site.ts).
- [ ] Agregar el usuario y la URL de Instagram cuando se cree la cuenta. El campo `instagram` está preparado en [site.ts](src/data/site.ts).

## Pruebas y lanzamiento

- [x] Verificar en Chrome la navegación, el menú y las tarifas de los cuatro servicios a 1440, 390 y 320 px. Se revisaron capturas de Inicio y Agendar en escritorio y móvil.
- [x] Comprobar los enlaces y el formulario de WhatsApp con datos ficticios. En escritorio y móvil se verificaron el número, la modalidad, el servicio, la franja horaria y los demás datos elegidos. Las aperturas se interceptaron en el navegador de pruebas.
- [x] Preparar la vista previa con [GitHub Actions](.github/workflows/pages.yml) en [ShirleyHoyos/brujula-mental](https://github.com/ShirleyHoyos/brujula-mental). El workflow verifica la compilación y ejecuta las pruebas antes de publicar en [GitHub Pages](https://shirleyhoyos.github.io/brujula-mental/).
- [ ] Elegir y conectar el dominio definitivo. La URL y la subruta de despliegue provienen de la configuración de Pages.
- [ ] Verificar el dominio en Google Search Console y enviar `sitemap-index.xml`. Si se usa una etiqueta de verificación, configurarla en `seo.googleSiteVerification`.
- [ ] Decidir si se usará Google Analytics 4. El ID se configura en `seo.gaMeasurementId`.
- [ ] Evaluar el Perfil de Empresa de Google cuando se confirme el consultorio presencial.

## Decisiones ya aplicadas

- Identidad de Brújula Mental aplicada al encabezado, pie de página, favicon y vista previa para compartir.
- Perfil de [Sandra Shirley Hoyos Cruzado](src/content/professionals/shirley-hoyos-cruzado.md) actualizado con su CV y la foto de su portafolio.
- Sesiones de **60 minutos**. Tarifa de **S/ 100 virtual** y **S/ 130 presencial** desde la primera consulta.
- Atención de lunes a viernes de **9:00 a. m. a 8:00 p. m.** y sábados de **9:00 a. m. a 1:00 p. m.** Cancelación o reprogramación sin costo con al menos 24 horas de aviso. Las ausencias sin aviso se consideran sesión realizada.
- Atención presencial con cita previa en **Jesús María, Lima**. El mapa muestra el distrito.
- **+51 986 625 219** configurado como único canal de contacto.
- Últimas comprobaciones con `npm run check` sin errores ni advertencias y `npm run build` con 15 páginas generadas.

## Vista previa local

Ejecuta este comando desde la carpeta del proyecto.

```bash
npm run dev
```

Abre [la web local](http://localhost:4321/).
