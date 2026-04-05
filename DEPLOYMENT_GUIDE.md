═══════════════════════════════════════════════════════════════════════════════
🚀 GUÍA COMPLETA DE DEPLOYMENT - GOOGLE SEARCH CONSOLE COMPLIANCE
═══════════════════════════════════════════════════════════════════════════════

📅 FECHA: 5 de Abril de 2026
🎯 OBJETIVO: Optimizar sitio para indexación completa en Google y cumplimiento GDPR/LSSI-CE
👤 PROYECTO: "Compro Tu Coche Asturias" 
📊 ESTADÍSTICAS: 85 páginas, 6 ciudades, 5 servicios, 43 barrios + 30 combinada

═══════════════════════════════════════════════════════════════════════════════
📋 1. ARCHIVOS CREADOS Y CONFIGURADOS
═══════════════════════════════════════════════════════════════════════════════

✅ ARCHIVOS DE COMPLIANCE (Crear en raíz del hosting):

1. 📄 robots.txt (45 líneas)
   • Directivas de crawleo para Googlebot
   • Bloquea scrapers agresivos (AhrefsBot, SemrushBot)
   • Apunta a sitemap.xml para Google/Bing
   • Crawl-delay: 0 para máxima velocidad de Google
   → UBICACIÓN: /robots.txt (raíz)
   → PERMISOS: 644
   → CONTENIDO: Linterna para Google, restricciones para bots maliciosos

2. 🌐 .htaccess (118 líneas)
   • Redirección HTTP → HTTPS (301 permanente)
   • Compresión Gzip (HTML, CSS, JS, fonts, video)
   • Cache headers por tipo de archivo (1 día - 1 año)
   • Security headers (X-Frame-Options, CSP, Referrer-Policy)
   • Bloqueo de archivos sensibles (.env, .git, .htaccess, *.log)
   → UBICACIÓN: /.htaccess (raíz)
   → PERMISOS: 644
   → REQUIERE: Apache o LiteSpeed server

3. 🗺️ sitemap.xml [GENERADO - 85 URLs]
   • URLs de todas las 85 páginas con prioridades
   • Frequency changes automáticas por tipo de página
   • Last modification dates ISO format
   • Ejecutado: node generate-sitemap.js
   → UBICACIÓN: /sitemap.xml (raíz)
   → ACTUALIZAR: Después de cada cambio (rerun generate-sitemap.js)

✅ PÁGINAS LEGALES CREADAS (Crear en raíz, linked desde footer):

4. 📜 politicas-privacidad.html (230+ líneas) [CREADO]
   • Cumple GDPR (Reglamento 2016/679)
   • 12 secciones: Responsable, datos, base legal, finalidad, destinatarios, 
     conservación, derechos ARCO+Portabilidad, seguridad, cookies, cambios, reclamaciones
   • Contacto AEPD (Autoridad Protección Datos): 912 663 517
   • Links a aviso-legal, politicas-cookies, terminos-servicio
   → UBICACIÓN: /politicas-privacidad.html
   → LINKED: En footer de todas las 85 páginas

5. 📋 aviso-legal.html (250+ líneas) [CREADO]
   • Requisito español LSSI-CE
   • Información del proveedor (razón social, NIF, domicilio)
   • Limitaciones de responsabilidad
   • Propiedad intelectual y copyright
   • Información sobre vehículos
   • Avisos de regulación (reglamentación de compra-venta)
   → UBICACIÓN: /aviso-legal.html
   → LINKED: Footer todas las páginas

6. 🍪 politicas-cookies.html (280+ líneas) [CREADO]
   • GDPR cookie consent requirements
   • Clasificación: Necesarias (sesión) vs Opcionales (Analytics, Publicidad)
   • Tabla de cookies (sessionid, form_token, language, _ga, _gid, _gat)
   • Gestión de cookies por navegador (Chrome, Firefox, Safari, Edge)
   • Consentimiento explícito requerido para Analytics/Third-party
   • Derechos del usuario (GDPR ARCO, portabilidad, reclamaciones AEPD)
   → UBICACIÓN: /politicas-cookies.html
   → LINKED: Footer todas las páginas

7. ⚖️ terminos-servicio.html (300+ líneas) [CREADO]
   • Definiciones legales (Empresa, Cliente, Vehículo, Tasación, Servicio)
   • Descripción complete del servicio (tasación, compra, pago, transferencia)
   • Responsabilidades del cliente (información verídica, documentación)
   • Penalizaciones por incumplimiento (fraude, información falsa)
   • Responsabilidades de la Empresa vs Limitaciones
   • "Venta TAL COMO SE VE, SIN GARANTÍA" - Critical Legal Disclaimer
   • Desistimiento: NO aplica para compras presenciales (LSSI-CE Art. 34)
   • Ley aplicable: Español | Jurisdicción: Asturias
   → UBICACIÓN: /terminos-servicio.html
   → LINKED: Footer todas las páginas

✅ GENERADORES Y SCRIPTS:

8. 📊 generate-sitemap.js (117 líneas) [CREADO Y EJECUTADO]
   • Lee pages.json (85 entradas)
   • Asigna priorities: core=1.0, ciudad/tematica=0.9, barrio=0.8, combinada=0.7
   • Asigna changefreq: weekly (core/ciudad/tematica), monthly (barrio/combinada)
   • Genera sitemap.xml con 85 <url> entries
   → EJECUTAR: node generate-sitemap.js
   → OUTPUT: /sitemap.xml (auto-creado)

9. 🔧 generate.js [ORIGINAL + ACTUALIZADO]
   • Re-ejecutado después de actualizar template.html footer
   • Regeneró todas 85 páginas con links legales correctos
   • Status: ✅ 85 páginas generadas correctamente

10. 📋 schema-generator.js (200+ líneas) [CREADO]
    • Generador de Schema.org JSON-LD data structures
    • Tipos: LocalBusiness, Service, BreadcrumbList, FAQPage, AggregateOffer
    • Ready to integrate en generate.js para insertar en <head> de cada página
    • Mejora Rich Results en Google (snippets, ratings, FAQs, etc.)
    → INTEGRACIÓN PENDIENTE: Uncomment en template.html <head>

✅ TEMPLATE ACTUALIZADO:

11. 📄 template.html [ACTUALIZADO]
    • Footer links corregidos:
      ✅ ../aviso-legal.html (CORRECTO)
      ✅ ../politicas-privacidad.html (CORRECTO - antes era ../politica-privacidad.html)
      ✅ ../politicas-cookies.html (CORRECTO - antes era ../cookies.html)
      ✅ ../terminos-servicio.html (NUEVO)
    • Todos los 85 páginas ahora apuntan a las 4 páginas legales
    → Re-generated: 85 páginas con footer actualizado

═══════════════════════════════════════════════════════════════════════════════
🔐 2. INSTRUCCIONES DE DEPLOYMENT
═══════════════════════════════════════════════════════════════════════════════

PASO 1: Preparar archivos locales
────────────────────────────────
✅ robots.txt - LISTO
✅ .htaccess - LISTO
✅ sitemap.xml - LISTO (ya ejecutado)
✅ politicas-privacidad.html - LISTO
✅ aviso-legal.html - LISTO
✅ politicas-cookies.html - LISTO
✅ terminos-servicio.html - LISTO
✅ pages/ (85 HTML) - LISTO (regeneradas)
✅ css/, img/, js/, videos/ - SIN CAMBIOS

PASO 2: Subir archivos vía FTP/SFTP
────────────────────────────────────
Estructura esperada en servidor:

comprotucochealmejorprecio.es/
├── robots.txt                    ← SUBIR A RAÍZ
├── sitemap.xml                   ← SUBIR A RAÍZ (generado localmente)
├── .htaccess                      ← SUBIR A RAÍZ (si Apache/LiteSpeed)
├── aviso-legal.html              ← SUBIR A RAÍZ
├── politicas-privacidad.html     ← SUBIR A RAÍZ
├── politicas-cookies.html        ← SUBIR A RAÍZ
├── terminos-servicio.html        ← SUBIR A RAÍZ
├── index.html
├── css/
├── js/
├── img/
├── videos/
└── pages/
    ├── index.html
    ├── oviedo.html
    ├── gijon.html
    ... (85 total)

PASO 3: Verificar en servidor
──────────────────────────────

1. Verificar robots.txt:
   https://www.comprotucochealmejorprecio.es/robots.txt
   → Debe mostrar contenido de robots.txt

2. Verificar sitemap.xml:
   https://www.comprotucochealmejorprecio.es/sitemap.xml
   → Debe mostrar XML con 85 <url> entries

3. Verificar .htaccess (si aplica):
   • Navega a http://www.comprotucochealmejorprecio.es
   • Debe redirigir automáticamente a https://
   • Inspecciona response headers en DevTools
   • Busca: "Location: https://..." (301 redirect)

4. Verificar páginas legales:
   https://www.comprotucochealmejorprecio.es/politicas-privacidad.html
   https://www.comprotucochealmejorprecio.es/aviso-legal.html
   https://www.comprotucochealmejorprecio.es/politicas-cookies.html
   https://www.comprotucochealmejorprecio.es/terminos-servicio.html
   → Todas deben cargar sin errores

5. Verificar footer en página generada:
   https://www.comprotucochealmejorprecio.es/pages/oviedo.html
   → Scroll al footer
   → Verifica 4 links legales presentes y funcionales

═══════════════════════════════════════════════════════════════════════════════
🔍 3. GOOGLE SEARCH CONSOLE - CONFIGURATION STEPS
═══════════════════════════════════════════════════════════════════════════════

1. Acceder a Google Search Console:
   https://search.google.com/search-console
   
2. Agregar propiedad:
   • Selecciona "URL prefix" (no "Domain property")
   • Ingresa: https://www.comprotucochealmejorprecio.es
   • Sigue pasos de verificación (DNS, Meta Tag, HTML file, etc.)

3. Enviar Sitemap:
   • Ve a Sitemaps (menú izquierdo)
   • Click "Add/Test Sitemap"
   • Ingresa: https://www.comprotucochealmejorprecio.es/sitemap.xml
   • Click "Submit"
   • Monitor "Status": Debe pasar de "Pending" → "Success" (24-48 horas)

4. Verificar robots.txt:
   • Ve a "Settings" → "Crawl"
   • Descarga robots.txt actual de tu servidor
   • Compare con tu archivo local para asegurar que coincidan

5. Enviar dirección:
   • Ve a "Settings" → "Preferred domain"
   • Elige www version o non-www consistentemente
   • Google rastreará toda redireccion automáticamente

6. Monitorear cobertura:
   • Ve a "Pages" → "Coverage"
   • Espera 24-48 horas para que Google rastree sitio
   • Target: 85 páginas "Indexed"
   • Busca "excluded" items - investiga si críticos

7. Monitorear datos estructurados:
   • Ve a "Enhancements" → "Rich Results"
   • Busca "LocalBusiness", "FAQPage", etc. una vez integrado
   • Monitor para errores de Schema.org

═══════════════════════════════════════════════════════════════════════════════
📊 4. VERIFICACIÓN DE META TAGS
═══════════════════════════════════════════════════════════════════════════════

Verificar en página generada (ej: oviedo.html):
Botón derecho → "Ver Código Fuente" o F12

✅ Debe contener EN EL <HEAD>:

1. Charset: <meta charset="UTF-8">
2. Viewport: <meta name="viewport" content="width=device-width, initial-scale=1.0">
3. Title: <title>Compro Tu Coche en Oviedo...</title>
4. Description: <meta name="description" content="...">
5. Keywords: <meta name="keywords" content="...">
6. Canonical: <link rel="canonical" href="https://www.comprotucochealmejorprecio.es/pages/oviedo.html">
7. Geo Tags: <meta name="geo.region" content="ES-AS">
8. OG Tags: <meta property="og:title">, <meta property="og:description">, etc.

Status: ✅ Verificado - Todos presentes en template.html

═══════════════════════════════════════════════════════════════════════════════
⚖️ 5. CUMPLIMIENTO LEGAL (GDPR/LSSI-CE)
═══════════════════════════════════════════════════════════════════════════════

✅ GDPR (EU General Data Protection Regulation):
   ✅ Política de Privacidad (CREADA)
   ✅ Política de Cookies con consentimiento (CREADA)
   ✅ Derechos ARCO documentados (Acceso, Rectificación, Cancelación, Oposición)
   ✅ Derecho de portabilidad documentado
   ✅ Contacto AEPD (Autoridad Protección Datos) incluido
   ✅ Cláusula de cookies en politicas-cookies.html
   
✅ LSSI-CE (Ley de la Sociedad de la Información - requisito español):
   ✅ Aviso Legal con info del proveedor (CREADA)
   ✅ Responsabilidad limitada documentada
   ✅ Propiedad intelectual declarada
   ✅ Información de comercio (compra-venta de vehículos)
   ✅ Disclaimers de responsabilidad
   
✅ DATOS COMERCIALES:
   ✅ Términos de Servicio (CREADA)
   ✅ Proceso de compra documentado
   ✅ Cláusula "Venta tal como se ve"
   ✅ Jurisdicción española (Asturias) declarada
   ✅ Desistimiento NO aplica a compras presenciales

⚠️ PENDIENTE: Newsletter/Marketing opt-in
   Si agregas newsletter, requiere:
   • Double opt-in confirmation
   • Enlace unsubscribe en cada email
   • Retención de datos por duración de consentimiento

═══════════════════════════════════════════════════════════════════════════════
🎨 6. OPTIMIZACIONES TÉCNICAS IMPLEMENTADAS
═══════════════════════════════════════════════════════════════════════════════

✅ Server-level (.htaccess):
   • HTTPS 301 redirect (Mejora seguridad + SEO)
   • Gzip compression (Reduce tamaño 60-80%)
   • Browser caching (Reduce server load)
   • Security headers (Previene ataques common)
   • Expiración de archivos (1 día HTML, 30 días CSS/JS, 1 año media)

✅ URL Structure:
   • Canonical URLs (Evita duplicates)
   • Relative paths (../css/, ../img/, etc.)
   • Descriptive slugs (oviedo.html, no page123.html)
   • Geo-tagged (oviedo, gijon, aviles, etc.)

✅ Content Structure:
   • Unique H1 per page (Evita duplicate content)
   • Unique content sections (Barrio, Ciudad, Combinada, Tematica)
   • Internal linking (Entre pages)
   • Call-to-action buttons

✅ Meta Tags:
   • Title (50-60 chars, keyword-focused)
   • Description (150-160 chars, unique)
   • Keywords (5-8 per page)
   • Geo tags (region/placename)
   • Open Graph (social sharing)

═══════════════════════════════════════════════════════════════════════════════
📈 7. MONITOREO POST-DEPLOYMENT
═══════════════════════════════════════════════════════════════════════════════

Primera semana:
✅ Verificar robots.txt en GSC
✅ Verificar sitemap.xml submission status
✅ Monitorear indexación en "Coverage" report
✅ Buscar site:comprotucochealmejorprecio.es en Google (debe listar páginas)

Primera mes:
✅ Analizar traffic en Google Analytics/Search Console
✅ Identificar páginas con impresiones pero sin clics (mejorar title/description)
✅ Revisar "Rich Results" si Schema.org está integrado
✅ Monitorear "Mobile Usability" issues

Tres meses:
✅ Analizar keywords ranking en Search Console
✅ Identificar pages sin traffic, optimizar o eliminar
✅ A/B test titles/descriptions basado en CTR
✅ Revisar "Speed Insights" via PageSpeed Tools

═══════════════════════════════════════════════════════════════════════════════
🛠️ 8. PRÓXIMOS PASOS OPCIONALES (FUTURO)
═══════════════════════════════════════════════════════════════════════════════

1. Schema.org JSON-LD Integration (Ready - schema-generator.js):
   • Insertar <script type="application/ld+json"> en template.html
   • Activará Rich Results: ratings, FAQ, LocalBusiness snippet
   • Test en: https://search.google.com/test/rich-results

2. Google My Business:
   • Create profile para Oviedo, Gijón, Avilés + 3 ciudades
   • Agrega fotos de vehículos
   • Recolecta reviews (target: 4.5+ rating)

3. Local Schema Markup:
   • Diferentes canónicas por ciudad
   • Agregar "Service Area" maps
   • Schema para cada "Address" de oficina

4. Advanced Analytics:
   • Conversion tracking (Form submissions)
   • Goal tracking (Tasación clicks)
   • Remarketing audiences

5. Backlink Building:
   • Contactar directorios locales Asturias
   • Obtener links desde Chamber of Commerce
   • Press release para servicios nuevos

═══════════════════════════════════════════════════════════════════════════════
✅ CHECKLIST PRE-DEPLOYMENT
═══════════════════════════════════════════════════════════════════════════════

□ Preparación Local:
  □ robots.txt generado y verificado
  □ sitemap.xml ejecutado (generate-sitemap.js)
  □ .htaccess preparado
  □ Todas 4 páginas legales creadas y linkeadas
  □ Todas 85 páginas regeneradas con footer actualizado

□ Validación:
  □ Verificar 0 broken links en footer
  □ Verificar todos <title> unique
  □ Verificar todos <meta name="description"> present
  □ Verificar robots.txt válido (no 404)
  □ Verificar sitemap.xml well-formed XML

□ Deployment:
  □ Subir robots.txt a raíz
  □ Subir sitemap.xml a raíz
  □ Subir .htaccess a raíz (si Apache)
  □ Subir 4 páginas legales a raíz
  □ Subir /pages/ actualizado (si cambios)

□ Post-Deployment:
  □ Acceder https://Google.com → ver HTTPS redirect
  □ Verificar robots.txt accesible
  □ Verificar sitemap.xml accesible
  □ Verificar páginas legales accesibles
  □ Registrar en Google Search Console
  □ Submit sitemap en GSC
  □ Monitor coverage report

═══════════════════════════════════════════════════════════════════════════════
📞 CONTACTO Y SOPORTE
═══════════════════════════════════════════════════════════════════════════════

Empresa: Compro Tu Coche Asturias
Teléfono: 624 214 917
Email: cochealmejorprecio@gmail.com
Web: https://www.comprotucochealmejorprecio.es

Google Search Console Support:
https://support.google.com/webmasters

GDPR/AEPD Reclamaciones:
Teléfono: 912 663 517
Web: https://www.aepd.es

═══════════════════════════════════════════════════════════════════════════════
📝 CHANGELOG
═══════════════════════════════════════════════════════════════════════════════

2026-04-05:
✅ Creado aviso-legal.html (LSSI-CE compliance)
✅ Creado politicas-cookies.html (GDPR compliance)
✅ Creado terminos-servicio.html (Legal protection)
✅ Ejecutado generate-sitemap.js → sitemap.xml (85 URLs)
✅ Actualizado template.html footer links
✅ Regeneradas 85 páginas con footer correcto
✅ Creado schema-generator.js (Rich Results ready)
✅ Creado este documento de deployment

═══════════════════════════════════════════════════════════════════════════════
🎉 DEPLOY STATUS: READY FOR PRODUCTION
═══════════════════════════════════════════════════════════════════════════════
