# Gabriel Gallardo · Portafolio profesional

Sitio estático en HTML, CSS y JavaScript, sin dependencias externas ni pasos de compilación.

## Abrir localmente
Extrae el ZIP completo. Abre `index.html` en tu navegador. Para simular el alojamiento HTTP, desde esta carpeta ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

## Publicar en GitHub Pages
1. Crea un repositorio público (por ejemplo `portafolio`).
2. Sube **el contenido de esta carpeta**, no el ZIP ni una carpeta adicional. `index.html` debe quedar en la raíz del repositorio.
3. En Settings → Pages, selecciona Deploy from a branch, rama `main`, carpeta `/ (root)`; guarda.
4. GitHub mostrará la URL de tu sitio. Para un repositorio llamado `portafolio`, normalmente será `https://TU-USUARIO.github.io/portafolio/`.

## Personalizar antes de publicar
- `index.html`: modifica los textos y agrega tus enlaces reales de GitHub y LinkedIn en la sección Contacto. Confirma que quieres publicar el correo de contacto y revisa las habilidades.
- `cv.html`: CV público, actualizado con el título y el certificado Scrum. El botón de impresión permite guardarlo como PDF. No contiene RUT, teléfono, dirección exacta ni fecha de nacimiento.
- `proyectos/boxing.html`: añade fotos y plano original en `assets/` y enlázalos desde la galería. La interfaz es una reconstrucción basada en el último marcador conocido, no una copia del código original. Los datos son simulados; no hay conexión a hardware. No publiques claves Wi-Fi ni datos de pacientes o sistemas institucionales.
- `proyectos/chess.html`: juego de ajedrez funcional, motor propio de demostración, tres dificultades.
- `proyectos/agenda.html`: login ficticio (`demo123`) y agenda de demostración con almacenamiento local. No es autenticación segura ni una aplicación multiusuario. Para reservas reales se necesita un backend y una base de datos.
- Los certificados originales no se incluyen porque contienen datos personales, identificadores o firmas. Las credenciales están resumidas en texto.
- Revisa el portafolio antes de presentarlo; el código de las demos es una implementación inicial asistida, útil para estudiarla, modificarla y explicar cómo funciona.

## Versión 2
- Sección de competencias con ocho áreas, etiquetas de contexto y filtros accesibles; cinco casos de trabajo y formación, sin sustituir los tres proyectos interactivos originales.
- CV público actualizado con ITIL, pentesting, Orange Data Mining, Power BI, redes y Docker. Power BI se incorpora como conocimiento declarado, sin inventar proyectos ni certificaciones. ITIL y pentesting se identifican como formación académica.
- `js/portfolio.js`: filtrado local de competencias. No requiere internet ni servidor externo.

## V3 — enfoque reclutadores
- Resumen de 30 segundos y experiencia profesional antes de proyectos.
- CV PDF de una columna en assets/CV_Gabriel_Gallardo.pdf. Antes de postular, agrega tu URL real del portafolio y de LinkedIn/GitHub si corresponde.
- Power BI figura como conocimiento declarado; ITIL y pentesting como formación académica.
