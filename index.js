const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const TOKEN = "MTQzNjg0MTk5OTQ5NDk0Mjc4MQ.G2IklJ.GG3dTi7dscuXU-vsx2tBkiN_n2VyveBWKHShho";

client.once('ready', () => {
  console.log(`🤖 Connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', message => {
  if (message.author.bot) return;
  if (message.content.toLowerCase() === 'roulette') {
    const colors = ['🔴 Rouge', '⚫ Noir', '🟢 Vert'];
    const result = colors[Math.floor(Math.random() * colors.length)];
    message.channel.send(`🎡 Roulette : ${result}`);
  }
});

client.login(TOKEN);
Ajout du fichier index.js
