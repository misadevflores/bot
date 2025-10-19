const { createBot, createProvider, createFlow, addKeyword } = require('@bot-whatsapp/bot')
const QRPortalWeb = require('@bot-whatsapp/portal')
const BaileysProvider = require('@bot-whatsapp/provider/baileys')
const JsonFileAdapter = require('@bot-whatsapp/database/json')

// ===============================
// 💬 FLUJOS DEL CHATBOT MISADEV
// ===============================

// 🧾 COTIZACIÓN PERSONALIZADA (con formulario)
const flowCotizacion = addKeyword(['cotizar', 'cotización', 'propuesta', '1'])
    .addAnswer(
        [
            '📝 *Cotización de Proyecto Web*',
            '¡Excelente decisión! 💡 En *Misadev Flores* creamos sitios web, tiendas online y sistemas personalizados.',
            '',
            'Vamos a realizar una pequeña cotización.',
            'Por favor, escribe tu *nombre completo*:'
        ],
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ nombre: ctx.body })
            await flowDynamic('Perfecto ✅ Ahora, ¿qué *tipo de proyecto* necesitas? (sitio web, tienda online, sistema, etc.)')
        }
    )
    .addAnswer(
        '',
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ tipo: ctx.body })
            await flowDynamic('Genial 👌 ¿Ya tienes *dominio o hosting*? (Sí / No)')
        }
    )
    .addAnswer(
        '',
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ hosting: ctx.body })
            await flowDynamic('💰 ¿Cuál es tu *presupuesto estimado* o rango aproximado en Bs o USD?')
        }
    )
    .addAnswer(
        '',
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ presupuesto: ctx.body })
            await flowDynamic('📝 Cuéntame brevemente qué necesitas que haga tu sitio o sistema.')
        }
    )
    .addAnswer(
        '',
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ descripcion: ctx.body })
            await flowDynamic('📧 Por último, déjame tu *correo electrónico o número de WhatsApp* para enviarte la propuesta.')
        }
    )
    .addAnswer(
        '',
        { capture: true },
        async (ctx, { state, flowDynamic }) => {
            await state.update({ contacto: ctx.body })
            const datos = state.getMyState()
            await flowDynamic([
                '✅ *Resumen de tu solicitud:*',
                `👤 Nombre: ${datos.nombre}`,
                `💼 Proyecto: ${datos.tipo}`,
                `🌐 Hosting/Dominio: ${datos.hosting}`,
                `💰 Presupuesto: ${datos.presupuesto}`,
                `📝 Descripción: ${datos.descripcion}`,
                `📧 Contacto: ${datos.contacto}`,
                '',
                '📨 ¡Gracias por tu información! En breve te enviaremos una propuesta personalizada 🚀',
                '🔗 También puedes llenar el formulario en:',
                '🌐 https://misadevflores.com/cotizacion'
            ])
        }
    )

// 🛠️ SOPORTE Y ASESORÍA
const flowSoporte = addKeyword(['soporte', 'ayuda', 'problema', 'asesoría', 'asesoria', '4']).addAnswer([
    '🧠 *Soporte Técnico y Asesoría*',
    '¿Tienes un problema con tu sitio web o sistema?',
    'Ofrecemos asistencia técnica y consultoría profesional para mantener tu plataforma funcionando al 100%.',
    '',
    '📧 soporte@misadevflores.com',
    '📱 WhatsApp: https://wa.me/591XXXXXXXX',
    '🌐 https://misadevflores.com/soporte',
]);

// 💼 PLANES Y PRECIOS
const flowPlanes = addKeyword(['plan', 'planes', 'paquete', 'precio', '2']).addAnswer([
    '💰 *Planes de Desarrollo Web Misadev Flores*',
    '',
    '📦 *Paquete Emprende* — Ideal para pequeñas empresas:',
    '- Desarrollo web moderno',
    '- Formulario de contacto',
    '- SEO básico y soporte',
    '💵 3000 Bs',
    '',
    '⚙️ *Paquete Pro* — Ideal para medianas empresas:',
    '- Hosting incluido (.com / .net / .org)',
    '- SEO intermedio y animaciones',
    '💵 4200 Bs',
    '',
    '🚀 *Paquete Oro* — Ideal para grandes negocios:',
    '- Google Analytics y soporte premium',
    '- Optimización completa y branding',
    '💵 5200 Bs',
    '',
    '🔗 Más detalles: https://misadevflores.com',
]);

// 🌟 SERVICIOS GENERALES
const flowServicios = addKeyword(['servicios', 'servicio', '3']).addAnswer([
    '🌟 *Servicios Misadev Flores*',
    '',
    '🚀 *Desarrollo Web*: Sitios modernos y responsivos',
    '🎨 *Diseño UX/UI*: Interfaces en Figma o Canva',
    '🗂️ *Sistemas Web Personalizados* con PHP y MySQL',
    '🤖 *Automatización y Chatbots* (como este 😉)',
    '📈 *SEO y Marketing Digital*',
    '',
    '🌐 https://misadevflores.com/servicios',
]);

// 📘 INFORMACIÓN GENERAL
const flowInformacion = addKeyword(['info', 'informacion', 'información', '5']).addAnswer([
    '📘 *Sobre Misadev Flores*',
    '',
    '👨‍💻 *Desarrollador Web FullStack* con +4 años de experiencia.',
    '🚀 Más de 20 proyectos completados y clientes felices.',
    '',
    'Tecnologías: HTML, CSS, JavaScript, PHP, MySQL, WordPress, Next.js y más.',
    '',
    '🌐 https://misadevflores.com',
    '📧 contacto@misadevflores.com',
]);

// 🖼️ PORTAFOLIO
const flowPortafolio = addKeyword(['portafolio', 'portfolio', 'trabajos', '6']).addAnswer(
    [
        '🎨 *Portafolio Misadev Flores*',
        'Aquí tienes una muestra de mis trabajos realizados:',
    ],
    { media: { url: 'https://misadevflores.com/assets/images/home_01/logo-misadev-flores.png' } }
).addAnswer([
    '💼 Ver más proyectos:',
    '🌐 https://misadevflores.com/portfolio',
]);

// ⚠️ MENSAJE NO ENTENDIDO
const flowNoEntendido = addKeyword(['*']).addAnswer([
    '🤖 Lo siento, no entendí lo que dijiste.',
    'Por favor, escribe *menu* para volver al inicio.',
]);

// 🕒 TIMEOUT / INACTIVIDAD
const flowTimeout = addKeyword(['timeout']).addAnswer([
    '⏳ Parece que no respondiste.',
    'Escribe *menu* para volver al inicio del chat.',
]);

// 🏠 MENÚ PRINCIPAL
const flowPrincipal = addKeyword([
    'menu', 'menú', 'hola', 'buenas', 'hey', 'inicio', 'start',
])
.addAnswer(
    [
        '🙌 ¡Hola! Soy *Misadev* 🤖, el asistente virtual de *Misadev Flores*.',
        'Soy *Desarrollador Web FullStack* con experiencia en proyectos personalizados.',
        '',
        '¿En qué puedo ayudarte hoy?',
        '1️⃣ Cotización de Proyecto Web',
        '2️⃣ Planes y Precios',
        '3️⃣ Servicios Disponibles',
        '4️⃣ Asesoría / Soporte Técnico',
        '5️⃣ Información General',
        '6️⃣ Ver Portafolio 🎨',
    ],
    async (ctx, { flowDynamic }) => {
        const timeoutId = setTimeout(async () => {
            await flowDynamic(['⏳ ¿Sigues ahí? Escribe *menu* para comenzar de nuevo.']);
        }, 10000);
        ctx.onFinish(() => clearTimeout(timeoutId));
    },
    null,
    [
        flowCotizacion,
        flowPlanes,
        flowServicios,
        flowSoporte,
        flowInformacion,
        flowPortafolio,
        flowNoEntendido
    ]
);

// ===============================
// 🚀 CONFIGURACIÓN DEL BOT
// ===============================
const main = async () => {
    const adapterDB = new JsonFileAdapter();
    const adapterFlow = createFlow([flowPrincipal]);
    const adapterProvider = createProvider(BaileysProvider);

    createBot({
        flow: adapterFlow,
        provider: adapterProvider,
        database: adapterDB,
    });

    QRPortalWeb();
};

// Inicia el bot
main();
