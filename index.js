const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const lastMessageTime = {};
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: false,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot listo 🚀');
});

client.on('message_create', message => {

    if (message.fromMe) return;

    const now = Date.now();
    const user = message.from;

    if (lastMessageTime[user] && now - lastMessageTime[user] < 5000) {
        return; // ignora mensajes muy seguidos
    }

    lastMessageTime[user] = now;

    if (message.fromMe) return;

    const msg = message.body.toLowerCase();

    // 🟢 SALUDO
    if (msg.includes('hola')) {
        message.reply(`Hola 👋 Bienvenido a la inmobiliaria Century 21 Guerra Zanelli 🏡

¿Cómo podemos ayudarte?

1️⃣ Comprar propiedad
2️⃣ Alquilar
3️⃣ Tasar mi propiedad
4️⃣ Hablar con asesor`);
    }

    // 🟡 OPCIONES
    else if (msg === '1') {
        message.reply('Perfecto 👍 Tenemos casas, departamentos y terrenos.\n\nDecinos qué buscás y un asesor te ayuda.');
    }

    else if (msg === '2') {
        message.reply('Perfecto 👍 ¿En qué zona te gustaría alquilar?');
    }

    else if (
        msg.includes('palermo') ||
        msg.includes('belgrano') ||
        msg.includes('caballito') ||
        msg.includes('recoleta')
    ) {
        message.reply('Genial 👍 Tenemos opciones en esa zona.\n\nUn asesor se va a comunicar con vos en breve para enviarte propiedades disponibles 📲');
    }

    else if (msg === '3') {
        message.reply('Perfecto 👍 Te ayudamos con la tasación 📊\n\nUn asesor se va a comunicar con vos en breve para solicitarte los datos necesarios.');
    }

    else if (msg === '4') {
        message.reply('Perfecto 👍 Un asesor se va a comunicar con vos en breve.');
    }

    // 🔵 PALABRAS CLAVE (INSTAGRAM / LINKS)
    else if (
        msg.includes('precio') ||
        msg.includes('info') ||
        msg.includes('disponible') ||
        msg.includes('propiedad')
    ) {
        message.reply('Perfecto 👍 Un asesor te va a enviar toda la información en breve 📲');
    }

    // 🔴 FALLBACK (SI NO ENTIENDE)
    else {
        message.reply(`Hola 👋 Gracias por escribir a Century 21 Guerra Zanelli 🏡

Para ayudarte mejor, elegí una opción:

1️⃣ Comprar propiedad
2️⃣ Alquilar
3️⃣ Tasar mi propiedad
4️⃣ Hablar con asesor`);
    }
});

client.initialize();