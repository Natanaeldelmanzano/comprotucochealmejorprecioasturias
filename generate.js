#!/usr/bin/env node

/**
 * GENERADOR DE PÁGINAS - Compro Tu Coche Asturias
 * 
 * Genera páginas HTML usando:
 * - pages.json: datos de páginas
 * - template.html: plantilla base (con rutas relativas)
 * 
 * Estructura del proyecto:
 * /css/styles.css
 * /js/script.js
 * /img/
 * /videos/
 * /pages/ (carpeta de salida)
 *   ├── oviedo.html
 *   ├── gijon.html
 *   └── ...
 * template.html (plantilla dedicada)
 * index.html (página de inicio)
 * 
 * Uso: node generate.js
 */

const fs = require('fs');
const path = require('path');

// Configuración
const CONFIG = {
    pagesJsonPath: './pages.json',
    templatePath: './template.html',
    outputDir: './pages/',
    encoding: 'utf8'
};

console.log('\n' + '═'.repeat(70));
console.log('🚀 GENERADOR DE PÁGINAS - Compro Tu Coche Asturias');
console.log('═'.repeat(70) + '\n');

// Cargar archivos
let pagesData, templateHTML;

try {
    pagesData = JSON.parse(fs.readFileSync(CONFIG.pagesJsonPath, CONFIG.encoding));
    console.log(`✅ Cargado: ${CONFIG.pagesJsonPath} (${pagesData.pages.length} páginas)`);
} catch (error) {
    console.error(`❌ Error cargando ${CONFIG.pagesJsonPath}:`, error.message);
    process.exit(1);
}

try {
    templateHTML = fs.readFileSync(CONFIG.templatePath, CONFIG.encoding);
    console.log(`✅ Cargado: ${CONFIG.templatePath}`);
} catch (error) {
    console.error(`❌ Error cargando ${CONFIG.templatePath}:`, error.message);
    process.exit(1);
}

console.log('');

/**
 * Reemplaza metadatos SEO
 */
function replaceMetadata(html, page) {
    return html
        .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
        .replace(/<meta name="description" content=".*?">/, 
            `<meta name="description" content="${page.meta_description}">`)
        .replace(/<meta name="keywords" content=".*?">/, 
            `<meta name="keywords" content="${page.keywords}">`)
        .replace(/<link rel="canonical" href=".*?">/, 
            `<link rel="canonical" href="${page.canonical}">`)
        .replace(/<meta name="geo\.placename" content=".*?">/, 
            `<meta name="geo.placename" content="${page.geo_placename}">`)
        .replace(/<meta property="og:title" content=".*?">/, 
            `<meta property="og:title" content="${page.title}">`)
        .replace(/<meta property="og:description" content=".*?">/, 
            `<meta property="og:description" content="${page.meta_description}">`)
        .replace(/<meta property="og:url" content=".*?">/, 
            `<meta property="og:url" content="${page.canonical}">`);
}

/**
 * Reemplaza contenido del Hero
 */
function replaceHeroContent(html, page) {
    const h1Pattern = /<h1>\s*.*?\s*<span class="highlight">.*?<\/span>\s*<\/h1>/s;
    const newH1 = `<h1>
                ${page.h1}
                <span class="highlight">${page.h1_highlight}</span>
            </h1>`;
    
    return html.replace(h1Pattern, newH1);
}

/**
 * Genera contenido único para página de BARRIO
 */
function generateBarrioContent(page) {
    return `
    <!-- CONTENIDO ÚNICO: BARRIO ${page.barrio.toUpperCase()} -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">${page.barrio}, ${page.ciudad}</h2>
            <p class="section-subtitle">Servicio especializado de compra de vehículos en ${page.barrio}</p>
            
            <div class="content-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">¿Por qué vendernos tu coche?</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 0.5rem 0; display: flex; gap: 0.75rem;">
                            <span style="color: var(--primary); font-weight: bold;">✓</span>
                            <span><strong>Ubicación local:</strong> Nos desplazamos a tu domicilio en ${page.barrio}</span>
                        </li>
                        <li style="padding: 0.5rem 0; display: flex; gap: 0.75rem;">
                            <span style="color: var(--primary); font-weight: bold;">✓</span>
                            <span><strong>Tasación rápida:</strong> Valoración en menos de 2 minutos</span>
                        </li>
                        <li style="padding: 0.5rem 0; display: flex; gap: 0.75rem;">
                            <span style="color: var(--primary); font-weight: bold;">✓</span>
                            <span><strong>Pago inmediato:</strong> Recibe tu dinero al momento</span>
                        </li>
                        <li style="padding: 0.5rem 0; display: flex; gap: 0.75rem;">
                            <span style="color: var(--primary); font-weight: bold;">✓</span>
                            <span><strong>Sin complicaciones:</strong> Nos encargamos de todos los trámites</span>
                        </li>
                    </ul>
                </div>
                
                <div style="background: var(--light); padding: 2rem; border-radius: 12px;">
                    <h3 style="color: var(--secondary); margin-bottom: 1.5rem;">
                        <strong>¿Vendes tu coche en ${page.barrio}?</strong>
                    </h3>
                    <p style="margin-bottom: 1.5rem; font-size: 1.1rem;">
                        Llámenos ahora para una <strong>tasación GRATIS</strong>. Nos desplazamos a tu domicilio en ${page.barrio}.
                    </p>
                    <a href="tel:624214917" class="btn btn-primary" style="width: 100%; text-align: center;">
                        LLAMAR: 624 214 917
                    </a>
                    <p style="margin-top: 1rem; font-size: 0.9rem; text-align: center; color: var(--gray);">
                        Disponible: Lun-Vie 9:00-20:00 | Sáb 10:00-14:00
                    </p>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <a href="#formulario" class="btn btn-secondary">Solicitar Tasación Sin Compromiso</a>
            </div>
        </div>
    </section>`;
}

/**
 * Genera contenido único para página de CIUDAD
 */
function generateCiudadContent(page, allPages) {
    const barriosCity = allPages.filter(p => p.type === 'ciudad' && p.ciudad === page.ciudad);
    const serviciosCity = allPages.filter(p => p.type === 'tematica');
    
    const barriosLinks = barriosCity.slice(0, 8).map(b => 
        `<li><a href="${b.filename}" style="color: var(--primary); text-decoration: underline;">${b.barrio}</a></li>`
    ).join('');
    
    const serviciosLinks = serviciosCity.map(s => 
        `<li><a href="${s.filename}" style="color: var(--primary); text-decoration: underline;">${s.tema}</a></li>`
    ).join('');
    
    return `
    <!-- CONTENIDO ÚNICO: CIUDAD ${page.ciudad.toUpperCase()} -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">Servicios de Compra de Coches en ${page.ciudad}</h2>
            <p class="section-subtitle">Cobertura completa en todos los barrios y servicios especializados</p>
            
            <div class="content-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">Barrios de ${page.ciudad}</h3>
                    <ul style="columns: 2; list-style-position: inside;">
                        ${barriosLinks}
                    </ul>
                </div>
                
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">Servicios Disponibles</h3>
                    <ul style="columns: 1; list-style-position: inside;">
                        ${serviciosLinks}
                    </ul>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <a href="#formulario" class="btn btn-primary">Solicitar Tasación Gratis en ${page.ciudad}</a>
            </div>
        </div>
    </section>`;
}

/**
 * Genera contenido único para página COMBINADA (ciudad + temática)
 */
function generateCombinedContent(page, allPages) {
    return `
    <!-- CONTENIDO ÚNICO: ${page.tema.toUpperCase()} EN ${page.ciudad.toUpperCase()} -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">${page.tema} en ${page.ciudad}</h2>
            <p class="section-subtitle">Especialistas en compra de ${page.tema.toLowerCase()} en ${page.ciudad}</p>
            
            <div style="background: var(--light); padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                <h3 style="color: var(--secondary); margin-bottom: 1.5rem;">
                    <strong>¿Tienes un ${page.tema.toLowerCase().replace('coches ', 'coche ')} en ${page.ciudad}?</strong>
                </h3>
                <p style="margin-bottom: 1.5rem; font-size: 1.1rem;">
                    Somos especialistas en la compra de ${page.tema.toLowerCase()} en la zona de ${page.ciudad}. 
                    <strong>Valoración gratis, sin compromiso</strong> y pago al instante.
                </p>
                <a href="tel:624214917" class="btn btn-primary" style="width: 100%; max-width: 300px; text-align: center;">
                    LLAMAR PARA VALORACIÓN
                </a>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <a href="#formulario" class="btn btn-secondary">Solicitar Tasación Gratis</a>
            </div>
        </div>
    </section>`;
}


/**
 * Inserta contenido personalizado
 */
function insertCustomContent(html, page, allPages, config) {
    const insertPoint = html.indexOf('<!-- COBERTURA ASTURIAS -->');
    
    if (insertPoint === -1) {
        console.warn(`   ⚠️ Punto de inserción no encontrado`);
        return html;
    }
    
    let customContent = '';
    
    if (page.type === 'barrio') {
        customContent = generateBarrioContent(page);
    } else if (page.type === 'ciudad') {
        customContent = generateCiudadContent(page, allPages);
    } else if (page.type === 'combinada') {
        customContent = generateCombinedContent(page, allPages);
    } else if (page.type === 'tematica') {
        if (!page.beneficios || page.beneficios.length === 0) {
            customContent = '';
        } else {
            const beneficiosHTML = page.beneficios.map((beneficio, index) => 
                `                <div class="feature-card">
                    <div class="feature-icon">${index + 1}</div>
                    <h3>${beneficio}</h3>
                </div>`
            ).join('\n');
            
            customContent = `
    <!-- CONTENIDO TEMÁTICO: ${page.tema.toUpperCase()} -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">Compramos ${page.tema.toLowerCase()} en Asturias</h2>
            <p class="section-subtitle">${page.intro}</p>
            
            <div class="features-grid">
                ${beneficiosHTML}
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <a href="#formulario" class="btn btn-primary">Solicitar Tasación Gratis</a>
            </div>
        </div>
    </section>`;
        }
    }
    
    if (customContent) {
        html = html.substring(0, insertPoint) + customContent + '\n\n    ' + html.substring(insertPoint);
    }
    
    return html;
}

/**
 * Actualiza enlaces del footer (rutas relativas dentro de /pages/)
 */
function updateFooterLinks(html, allPages) {
    const ciudades = allPages.filter(p => p.type === 'ciudad');
    const tematicas = allPages.filter(p => p.type === 'tematica');
    
    // Enlaces ciudades (rutas relativas)
    const ciudadesLinks = ciudades.map(c => 
        `<a href="${c.filename}">${c.ciudad}</a>`
    ).join('\n                            ');
    
    const footerCiudadesPattern = /(<h3>Ciudades<\/h3>\s*<div class="footer-links">)([\s\S]*?)(<\/div>)/;
    html = html.replace(footerCiudadesPattern, `$1
                            ${ciudadesLinks}
                        $3`);
    
    // Enlaces servicios (rutas relativas)
    const serviciosLinks = tematicas.map(t => 
        `<a href="${t.filename}">${t.tema}</a>`
    ).join('\n                            ');
    
    const footerServiciosPattern = /(<h3>Servicios<\/h3>\s*<div class="footer-links">)([\s\S]*?)(<\/div>)/;
    html = html.replace(footerServiciosPattern, `$1
                            ${serviciosLinks}
                        $3`);
    
    return html;
}

/**
 * Genera una página
 */
function generatePage(page, allPages, config) {
    console.log(`📄 ${page.filename.padEnd(30)} (${page.type})`);
    
    let html = templateHTML;
    
    // Aplicar transformaciones
    html = replaceMetadata(html, page);
    html = replaceHeroContent(html, page);
    html = insertCustomContent(html, page, allPages, config);
    html = updateFooterLinks(html, allPages);
    
    // Crear directorio de salida si no existe
    if (!fs.existsSync(CONFIG.outputDir)) {
        fs.mkdirSync(CONFIG.outputDir, { recursive: true });
    }
    
    // Guardar archivo en carpeta /pages/
    const outputPath = path.join(CONFIG.outputDir, page.filename);
    
    try {
        fs.writeFileSync(outputPath, html, CONFIG.encoding);
        console.log(`   ✅ Generado en: pages/${page.filename}\n`);
        return true;
    } catch (error) {
        console.error(`   ❌ Error: ${error.message}\n`);
        return false;
    }
}

/**
 * Main
 */
function main() {
    const { pages, siteConfig } = pagesData;
    
    console.log('─'.repeat(70));
    console.log(`📊 Generando ${pages.length} páginas...\n`);
    console.log('─'.repeat(70) + '\n');
    
    let success = 0, failed = 0;
    
    pages.forEach(page => {
        if (generatePage(page, pages, siteConfig)) {
            success++;
        } else {
            failed++;
        }
    });
    
    console.log('═'.repeat(70));
    console.log(`✅ Generadas exitosamente: ${success} páginas`);
    if (failed > 0) {
        console.log(`❌ Fallidas: ${failed} páginas`);
    }
    console.log('═'.repeat(70));
    console.log('\n🎉 ¡GENERACIÓN COMPLETADA!\n');
}

// Ejecutar
main();
