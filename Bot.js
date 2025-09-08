const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

// Crear cliente de Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Cookie de Roblox segura desde Environment Variables
const ROBLOX_COOKIE = process.env.ROBLOX_COOKIE;

// Evento cuando el bot se conecta
client.once('ready', () => {
    console.log(`Conectado como ${client.user.tag}!`);
});

// Comando para obtener juegos de un usuario de Roblox
client.on('messageCreate', async message => {
    if(message.author.bot) return;

    // Comando: !robloxinfo <userId>
    if(message.content.startsWith('!robloxinfo')) {
        const args = message.content.split(' ');
        const userId = args[1];

        if(!userId) return message.channel.send("Por favor, proporciona un ID de usuario de Roblox.");

        try {
            const response = await axios.get(`https://games.roblox.com/v1/users/${userId}/games`, {
                headers: {
                    'Cookie': `.ROBLOSECURITY=${ROBLOX_COOKIE}`
                }
            });

            const games = response.data.data; // la API devuelve los juegos en data
            if(games.length === 0) return message.channel.send("No se encontraron juegos para este usuario.");

            const gameNames = games.map(g => g.name).join(', ');
            message.channel.send(`El usuario ha jugado los siguientes juegos: ${gameNames}`);
        } catch(err) {
            console.error(err.message);
            message.channel.send("Error al obtener los juegos. Verifica que la cookie y el ID sean correctos.");
        }
    }

    // Comando de prueba: !hola
    if(message.content === "!hola") {
        message.channel.send("¡Hola! Soy tu bot seguro y activo 24/7 😊");
    }
});

// Iniciar sesión con token de Discord seguro desde Environment Variables
client.login(process.env.TOKEN);
