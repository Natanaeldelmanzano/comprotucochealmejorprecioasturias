#!/usr/bin/env node

/**
 * GENERADOR DE SITEMAP.XML
 * Genera automáticamente sitemap.xml desde pages.json
 */

const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://www.comprotucochealmejorprecio.es';
const CONFIG = {
    pagesJsonPath: './pages.json',
    outputPath: './sitemap.xml',
    encoding: 'utf8'
};

console.log('\n' + '═'.repeat(70));
console.log('🗺️  GENERADOR DE SITEMAP.XML');
console.log('═'.repeat(70) + '\n');

let pagesData;

try {
    pagesData = JSON.parse(fs.readFileSync(CONFIG.pagesJsonPath, CONFIG.encoding));
    console.log(`✅ Cargado: ${CONFIG.pagesJsonPath} (${pagesData.pages.length} páginas)`);
} catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
}

const pages = pagesData.pages;

// Prioridades según tipo de página
const PRIORITY = {
    'core': '1.0',
    'ciudad': '0.9',
    'tematica': '0.9',
    'barrio': '0.8',
    'combinada': '0.7'
};

// Frecuencia de cambios
const CHANGE_FREQ = {
    'core': 'weekly',
    'ciudad': 'weekly',
    'tematica': 'weekly',
    'barrio': 'monthly',
    'combinada': 'monthly'
};

// Generar URLs del sitemap
const urlEntries = pages.map(page => {
    const loc = page.canonical || `${DOMAIN}/${page.filename}`;
    const priority = PRIORITY[page.type] || '0.8';
    const changefreq = CHANGE_FREQ[page.type] || 'monthly';
    const lastmod = new Date().toISOString().split('T')[0];

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('\n');

// Estructura del sitemap
const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

// Guardar archivo
try {
    fs.writeFileSync(CONFIG.outputPath, sitemapXML, CONFIG.encoding);
    console.log(`✅ Sitemap generado: ${CONFIG.outputPath}`);
    console.log(`📊 Total URLs: ${pages.length}`);
    console.log('\n✅ LISTO PARA GOOGLE SEARCH CONSOLE');
    console.log('   Sube en: https://search.google.com/search-console\n');
} catch (error) {
    console.error(`❌ Error al guardar: ${error.message}`);
    process.exit(1);
}
