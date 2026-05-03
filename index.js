const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.on('ready', () => {
  console.log("Tricraft bot is online!");
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.find(c => c.name === "welkom");
  if (!channel) return;

  channel.send(`⛏️ Welkom ${member.user.username} op Tricraft!`);
});

client.on('messageCreate', async message => {
  if (message.content === "!ticket") {
    const channel = await message.guild.channels.create({
      name: `ticket-${message.author.username}`,
      type: 0
    });

    channel.send(`🎟️ Ticket geopend door ${message.author}`);
  }
});

client.login(process.env.TOKEN);
