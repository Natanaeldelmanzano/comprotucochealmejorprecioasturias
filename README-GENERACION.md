# 🚗 SISTEMA DE GENERACIÓN DE PÁGINAS - Compro Tu Coche Asturias

Sistema completo para generar 100+ páginas HTML optimizadas para SEO local en Asturias.

---

## 📁 ESTRUCTURA DEL PROYECTO

```
proyecto/
├── index.html              ← Template base (con logo img)
├── css/
│   └── styles.css         ← Estilos (externo)
├── js/
│   └── script.js          ← JavaScript (externo)
├── img/
│   ├── logo3.png          ← Logo actual
│   ├── favicon.ico
│   └── ...                ← Otras imágenes
├── videos/
│   └── videohero.mp4      ← Video hero
├── pages.json             ← Datos de todas las páginas
├── generate.js            ← Generador Node.js
└── package.json           ← Configuración npm
```

---

## 🚀 INSTALACIÓN

### **Paso 1: Verificar Node.js**

```bash
node --version
```

Si no tienes Node.js, descárgalo de: https://nodejs.org

### **Paso 2: Navegar a tu proyecto**

```bash
cd /ruta/a/tu/proyecto/COMPROTUCOCHEALMEJORPRECIO
```

### **Paso 3: Instalar (opcional)**

```bash
npm install
```

---

## 🎯 USO BÁSICO

### **Generar todas las páginas:**

```bash
node generate.js
```

O usando npm:

```bash
npm run generate
```

**Resultado:** Se generarán todas las páginas HTML en la carpeta raíz.

---

## 📊 PÁGINAS GENERADAS

### **Actualmente configuradas (10 páginas):**

1. ✅ `index.html` - Página principal
2. ✅ `oviedo.html` - Ciudad Oviedo
3. ✅ `gijon.html` - Ciudad Gijón
4. ✅ `aviles.html` - Ciudad Avilés
5. ✅ `mieres.html` - Ciudad Mieres
6. ✅ `siero.html` - Ciudad Siero
7. ✅ `llanera.html` - Ciudad Llanera
8. ✅ `coches-averiados.html` - Temática
9. ✅ `coches-sin-itv.html` - Temática
10. ✅ `coches-siniestrados.html` - Temática

### **Para expandir a 100+ páginas:**

Edita `pages.json` y agrega:
- Páginas de barrios (35+)
- Páginas combinadas ciudad+temática (30+)
- Ciudades secundarias (15+)
- Más temáticas (10+)

---

## 🛠️ PERSONALIZACIÓN

### **Modificar datos de una página:**

Edita `pages.json`:

```json
{
  "type": "ciudad",
  "slug": "nombre-ciudad",
  "filename": "nombre-ciudad.html",
  "ciudad": "Nombre Ciudad",
  "title": "SEO Title...",
  "h1": "H1 Principal",
  "h1_highlight": "H1 Destacado",
  "meta_description": "Meta description...",
  "keywords": "keywords, separadas, por, comas",
  "canonical": "https://www.domain.com/nombre-ciudad.html",
  "geo_placename": "Nombre Ciudad",
  "barrios": ["Barrio 1", "Barrio 2"],
  "intro": "Texto introductorio...",
  "showHero": true,
  "showRapidoSeguroFacil": true,
  "showCoberturaBarrios": true,
  "showProblematicos": true,
  "showFormulario": true
}
```

### **Agregar nueva página:**

Añade un objeto en el array `pages` de `pages.json`:

```json
{
  "type": "barrio",
  "slug": "oviedo-pumar in",
  "filename": "oviedo-pumarin.html",
  "ciudad": "Oviedo",
  "barrio": "Pumarín",
  "title": "Compro Tu Coche en Pumarín (Oviedo)...",
  "h1": "Compramos Tu Coche en Pumarín",
  "h1_highlight": "Oviedo | Pago al Instante",
  ...
}
```

Luego ejecuta:

```bash
node generate.js
```

---

## 🎨 PROMPTS PARA VS CODE COPILOT

Si usas VS Code con Copilot (Claude Haiku 4.5), puedes usar estos prompts:

### **Prompt 1: Agregar 35 páginas de barrios**

```
Edita pages.json y agrega 35 nuevas páginas de barrios para Oviedo, Gijón y Avilés.

Para cada barrio crea una entrada como esta:
{
  "type": "barrio",
  "slug": "[ciudad]-[barrio-slug]",
  "filename": "[ciudad]-[barrio-slug].html",
  "ciudad": "[Ciudad]",
  "barrio": "[Barrio]",
  "title": "Compro Tu Coche en [Barrio] ([Ciudad]) - Tasación Gratis | Pago Inmediato",
  "h1": "Compramos Tu Coche en [Barrio]",
  "h1_highlight": "[Ciudad] | Pago al Instante",
  "meta_description": "Compramos coches en [Barrio], [Ciudad]. Tasación gratis en 2 minutos, pago al instante. Nos desplazamos sin coste. 624 214 917",
  "keywords": "comprar coche [barrio], vender coche [barrio] [ciudad], tasacion coche [barrio]",
  "canonical": "https://www.comprotucochealmejorprecio.es/[ciudad]-[barrio-slug].html",
  "geo_placename": "[Barrio], [Ciudad]",
  "intro": "Servicio de compra de vehículos en [Barrio], [Ciudad]. Nos desplazamos gratis a tu domicilio.",
  "showHero": true,
  "showRapidoSeguroFacil": true,
  "showFormulario": true
}

Barrios de Oviedo: Centro, Naranco, La Corredoria, Cristo, Teatinos, El Coto, La Argañosa, Pumarín, Ventanielles, Otero, Colloto

Barrios de Gijón: La Calzada, Cimavilla, El Llano, Somió, Montevil, El Bibio, La Arena, Nuevo Gijón, Contrueces, Viesques

Barrios de Avilés: Centro, La Luz, Versalles, Llaranes, Las Alas, El Quirinal, La Carriona, Villalegre, Miranda

Agrega estas páginas al array "pages" de pages.json manteniendo el formato JSON correcto.
```

### **Prompt 2: Agregar páginas combinadas ciudad+temática**

```
Edita pages.json y agrega 24 páginas combinadas de ciudad + temática.

Combina cada una de las 6 ciudades (Oviedo, Gijón, Avilés, Mieres, Siero, Llanera) con cada una de las 4 temáticas (Averiados, Sin ITV, Siniestrados, Desguace).

Ejemplo:
{
  "type": "combinada",
  "slug": "coches-averiados-oviedo",
  "filename": "coches-averiados-oviedo.html",
  "ciudad": "Oviedo",
  "tema": "Coches Averiados",
  "title": "Compro Coches Averiados en Oviedo - NO Reparar | Pago Inmediato",
  "h1": "Compramos Coches Averiados en Oviedo",
  "h1_highlight": "Motor, Caja, Embrague | Pago al Instante",
  "meta_description": "Compramos coches averiados en Oviedo. Motor fundido, caja rota. NO necesitas reparar. Pago inmediato. Grúa incluida. 624 214 917",
  "keywords": "comprar coche averiado oviedo, vender coche averiado oviedo, motor fundido oviedo",
  "canonical": "https://www.comprotucochealmejorprecio.es/coches-averiados-oviedo.html",
  "geo_placename": "Oviedo",
  "intro": "Compramos coches averiados en Oviedo y todos sus barrios. Problemas de motor, caja, embrague. NO necesitas reparar nada.",
  "showHero": true,
  "showTematicaContent": true,
  "showFormulario": true
}

Crea las 24 combinaciones y agrégalas al array "pages" de pages.json.
```

### **Prompt 3: Verificar estructura JSON**

```
Verifica que pages.json tiene una estructura JSON válida:
1. Todas las comas están correctamente colocadas
2. No hay comas finales antes de ]
3. Todos los strings están entre comillas dobles
4. No hay errores de sintaxis

Si encuentras errores, corrígelos.
```

---

## 🔧 MODIFICAR EL GENERADOR

### **Personalizar contenido generado:**

Edita `generate.js` y modifica las funciones:

- `replaceMetadata()` - Metadatos SEO
- `replaceHeroContent()` - Contenido Hero
- `generateBarriosSection()` - Sección barrios
- `generateTematicaContent()` - Contenido temático
- `updateFooterLinks()` - Enlaces footer

### **Ejemplo: Cambiar estructura de barrios**

```javascript
function generateBarriosSection(page, config) {
    if (!page.barrios) return '';
    
    const barriosCards = page.barrios.map(barrio => `
        <div class="barrio-item">
            <h4>${barrio}</h4>
            <a href="/${page.ciudad.toLowerCase()}-${barrio.toLowerCase().replace(/ /g, '-')}.html">
                Ver más →
            </a>
        </div>`
    ).join('');
    
    return `<section class="barrios">${barriosCards}</section>`;
}
```

---

## 📈 EXPANSIÓN A 100+ PÁGINAS

### **Plan recomendado:**

| Tipo | Cantidad | Total |
|------|----------|-------|
| Core | 1 | 1 |
| Ciudades | 6 | 7 |
| Barrios principales | 35 | 42 |
| Temáticas | 5 | 47 |
| Combinadas (ciudad+tema) | 30 | 77 |
| Ciudades secundarias | 15 | 92 |
| Páginas de servicio | 10 | 102 |

### **Ciudades secundarias sugeridas:**

- Langreo
- Castrillón
- Grado
- Navia
- Cangas del Narcea
- Valdés
- Tineo
- Pravia
- Villaviciosa
- Noreña
- Las Regueras
- Corvera
- Gozon
- Carreño
- Aller

### **Páginas de servicio:**

- `tasacion-online.html`
- `vender-coche-rapido.html`
- `compra-coches-usados.html`
- `como-funciona.html`
- `contacto.html`
- `aviso-legal.html`
- `politica-privacidad.html`
- `cookies.html`
- `preguntas-frecuentes.html`
- `blog.html`

---

## 🌐 DESPLIEGUE

### **Opción 1: Netlify**

1. Push a GitHub
2. Conecta con Netlify
3. Configuración:
   - Build command: `node generate.js`
   - Publish directory: `./`

### **Opción 2: Cloudflare Pages**

1. Push a GitHub
2. Conecta con Cloudflare Pages
3. Build command: `node generate.js`
4. Output directory: `./`

### **Opción 3: Vercel**

1. Push a GitHub
2. Importa en Vercel
3. Build command: `node generate.js`

---

## ✅ CHECKLIST POST-GENERACIÓN

Después de generar las páginas:

- [ ] Verificar todas las páginas se generaron
- [ ] Comprobar metadatos SEO (title, description)
- [ ] Verificar canonical URLs
- [ ] Comprobar enlaces internos
- [ ] Validar HTML (https://validator.w3.org)
- [ ] Probar responsive
- [ ] Verificar formularios funcionan
- [ ] Comprobar WhatsApp flotante
- [ ] Testear velocidad (GTmetrix)
- [ ] Crear sitemap.xml
- [ ] Subir a Google Search Console

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### **Error: "Cannot find module"**

```bash
npm install
```

### **Error: "ENOENT: no such file or directory"**

Verifica que estés en la carpeta correcta:

```bash
pwd
ls -la
```

### **Las páginas no se generan**

Verifica que `pages.json` es válido:

```bash
node -e "console.log(JSON.parse(require('fs').readFileSync('./pages.json')))"
```

### **Metadatos no se reemplazan**

Verifica los patrones regex en `generate.js` coinciden con tu `index.html`.

---

## 📞 CONTACTO

Para soporte técnico:
- Email: info@comprotucochealmejorprecio.es
- Teléfono: 624 214 917

---

## 📝 CHANGELOG

### v1.0.0 (2025-04-05)
- ✅ Sistema de generación inicial
- ✅ Soporte para ciudades, barrios, temáticas
- ✅ Template con CSS/JS externos
- ✅ SEO local optimizado
- ✅ 10 páginas base generadas

---

**¡Sistema listo para generar 100+ páginas optimizadas para SEO!** 🚀
