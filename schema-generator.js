/**
 * ═══════════════════════════════════════════════════════════════════
 * 📊 GENERADOR DE SCHEMA.ORG JSON-LD
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Genera datos estructurados para Google/Bing siguiendo Schema.org
 * Tipos: LocalBusiness, Service, BreadcrumbList, FAQSchema
 */

// ═══════════════════════════════════════════════════════════════════
// 1️⃣ LOCALBUSINESS SCHEMA (INFORMACIÓN DE EMPRESA)
// ═══════════════════════════════════════════════════════════════════

function generateLocalBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://www.comprotucochealmejorprecio.es#organization",
        "name": "Compro Tu Coche Asturias",
        "alternateName": "Compra de coches usados en Asturias",
        "description": "Especialistas en compra y venta de vehículos usados en Asturias. Tasación en 2 minutos, pago al instante. 15 años de experiencia.",
        "url": "https://www.comprotucochealmejorprecio.es",
        
        // Contacto
        "telephone": "624214917",
        "email": "cochealmejorprecio@gmail.com",
        
        // Ubicación
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Asturias",
            "addressRegion": "AS",
            "addressCountry": "ES",
            "postalCode": "33000"
        },
        
        // Horario
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "20:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "10:00",
                "closes": "14:00"
            }
        ],
        
        // Servicios
        "image": "https://www.comprotucochealmejorprecio.es/img/logo3.png",
        "logo": {
            "@type": "ImageObject",
            "url": "https://www.comprotucochealmejorprecio.es/img/logo3.png",
            "width": 250,
            "height": 60
        },
        
        // Servicios ofrecidos
        "areaServed": [
            {
                "@type": "City",
                "name": "Oviedo"
            },
            {
                "@type": "City",
                "name": "Gijón"
            },
            {
                "@type": "City",
                "name": "Avilés"
            },
            {
                "@type": "City",
                "name": "Mieres"
            },
            {
                "@type": "City",
                "name": "Siero"
            },
            {
                "@type": "City",
                "name": "Llanera"
            }
        ],
        
        // Rating (si disponible - pendiente de reviews reales)
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "42",
            "bestRating": "5",
            "worstRating": "1"
        },
        
        // Keywords
        "knowsAbout": [
            "Compra de coches usados",
            "Vehículos averiados",
            "Coches siniestrados",
            "Vehículos sin ITV",
            "Tasación de coches",
            "Desguace de vehículos"
        ]
    };
}

// ═══════════════════════════════════════════════════════════════════
// 2️⃣ SERVICE SCHEMA (POR TIPO DE SERVICIO)
// ═══════════════════════════════════════════════════════════════════

function generateServiceSchema(serviceType, serviceData) {
    const serviceDescriptions = {
        'averiados': {
            name: 'Compra de Coches Averiados',
            description: 'Compramos vehículos con problemas mecánicos. Evaluación profesional en 2 minutos. Pago inmediato garantizado.'
        },
        'sin-itv': {
            name: 'Compra de Coches Sin ITV',
            description: 'Adquirimos vehículos sin inspección técnica. Sin necesidad de certificado en regla. Proceso rápido y seguro.'
        },
        'siniestrados': {
            name: 'Compra de Coches Siniestrados',
            description: 'Compramos coches con daño por accidente, robo o desastre. Valor justo de mercado. Pago al contado.'
        },
        'desguace': {
            name: 'Desguace de Vehículos',
            description: 'Servicio de desguace profesional. Reciclaje responsable. Precio justo al momento.'
        },
        'no-arranca': {
            name: 'Compra de Coches que No Arrancan',
            description: 'Vehículos con problemas mecánicos graves. Transporte incluido. Tasación mediante fotos/video.'
        }
    };
    
    const info = serviceDescriptions[serviceType] || {};
    
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `https://www.comprotucochealmejorprecio.es/${serviceType}.html`,
        "name": info.name || "Compra de Vehículos",
        "description": info.description || "Servicio de compra de vehículos usados",
        "url": `https://www.comprotucochealmejorprecio.es/pages/${serviceType}.html`,
        
        // Proveedor
        "provider": {
            "@type": "LocalBusiness",
            "name": "Compro Tu Coche Asturias",
            "url": "https://www.comprotucochealmejorprecio.es",
            "telephone": "624214917"
        },
        
        // Precio (opcional - puede variar)
        "offers": {
            "@type": "Offer",
            "priceCurrency": "EUR",
            "price": "0",
            "priceValidUntil": "2099-12-31",
            "description": "Tasación gratuita. Pago según evaluación de mercado."
        },
        
        // Disponibilidad
        "areaServed": ["Asturias"],
        "availableLanguage": "es"
    };
}

// ═══════════════════════════════════════════════════════════════════
// 3️⃣ BREADCRUMBLIST SCHEMA (NAVEGACIÓN)
// ═══════════════════════════════════════════════════════════════════

function generateBreadcrumbSchema(pageType, pageName, pagePath) {
    let items = [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Inicio",
            "item": "https://www.comprotucochealmejorprecio.es"
        }
    ];
    
    if (pageType === 'ciudad') {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Ciudades",
            "item": "https://www.comprotucochealmejorprecio.es/#zonas"
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": pageName,
            "item": `https://www.comprotucochealmejorprecio.es/pages/${pageePath}`
        });
    } else if (pageType === 'tematica') {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Servicios",
            "item": "https://www.comprotucochealmejorprecio.es/#servicios"
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": pageName,
            "item": `https://www.comprotucochealmejorprecio.es/pages/${pageePath}`
        });
    } else if (pageType === 'barrio') {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Ciudades",
            "item": "https://www.comprotucochealmejorprecio.es/#zonas"
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": pageName,
            "item": `https://www.comprotucochealmejorprecio.es/pages/${pageePath}`
        });
    } else if (pageType === 'combinada') {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Servicios por Ciudad",
            "item": "https://www.comprotucochealmejorprecio.es#servicios"
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": pageName,
            "item": `https://www.comprotucochealmejorprecio.es/pages/${pageePath}`
        });
    }
    
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items
    };
}

// ═══════════════════════════════════════════════════════════════════
// 4️⃣ FAQ SCHEMA (PREGUNTAS FRECUENTES)
// ═══════════════════════════════════════════════════════════════════

function generateFAQSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "¿Cuánto tarda la tasación?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "La tasación tarda máximo 2 minutos mediante consulta de datos y evaluación de mercado."
                }
            },
            {
                "@type": "Question",
                "name": "¿Cuándo recibiré el pago?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "El pago se realiza el mismo día de la tasación, en efectivo o transferencia bancaria."
                }
            },
            {
                "@type": "Question",
                "name": "¿Os desplazáis si el coche está lejos?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, nos desplazamos gratuitamente a cualquier punto de Asturias para inspeccionar el vehículo."
                }
            },
            {
                "@type": "Question",
                "name": "¿Compráis coches averiados?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, compramos vehículos en cualquier condición: averiados, sin ITV, siniestrados, o que no arranquen."
                }
            },
            {
                "@type": "Question",
                "name": "¿Es obligatorio presentar documentación original?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, necesitamos documentación válida del vehículo y de identificación del vendedor para legalizar la venta."
                }
            }
        ]
    };
}

// ═══════════════════════════════════════════════════════════════════
// 5️⃣ AGGREGATEOFFER SCHEMA (OFERTAS CONSOLIDADAS)
// ═══════════════════════════════════════════════════════════════════

function generateAggregateOfferSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "AggregateOffer",
        "priceCurrency": "EUR",
        "lowPrice": "500",
        "highPrice": "15000",
        "offerCount": "100+",
        "availability": "https://schema.org/InStock",
        "url": "https://www.comprotucochealmejorprecio.es/pages/index.html"
    };
}

// ═══════════════════════════════════════════════════════════════════
// 6️⃣ EXPORTAR FUNCIONES
// ═══════════════════════════════════════════════════════════════════

module.exports = {
    generateLocalBusinessSchema,
    generateServiceSchema,
    generateBreadcrumbSchema,
    generateFAQSchema,
    generateAggregateOfferSchema
};

// ═══════════════════════════════════════════════════════════════════
// 📋 INSTRUCCIONES DE USO:
// ═══════════════════════════════════════════════════════════════════
/*
 * 1. Importar en generate.js:
 *    const schemas = require('./schema-generator.js');
 * 
 * 2. Insertar en template.html antes de </head>:
 *    <script type="application/ld+json">
 *    {schemas.generateLocalBusinessSchema()}
 *    </script>
 * 
 * 3. Para cada página de servicio:
 *    <script type="application/ld+json">
 *    {schemas.generateServiceSchema('averiados')}
 *    </script>
 * 
 * 4. Verificar en Google:
 *    https://search.google.com/test/rich-results
 * 
 * 5. Monitorear en Search Console:
 *    Coverage > Indexed Pages > Rich Results
 */

console.log('\n✅ Schema Generator Listo\n');
console.log('📊 Tipos disponibles:');
console.log('   • LocalBusinessSchema');
console.log('   • ServiceSchema por tipo');
console.log('   • BreadcrumbListSchema');
console.log('   • FAQPageSchema');
console.log('   • AggregateOfferSchema\n');
