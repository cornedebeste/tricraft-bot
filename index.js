const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionsBitField } = require('discord.js');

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

// 👋 WELCOME
client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.find(c => c.name === "welkom");
  if (!channel) return;

  channel.send(`⛏️ Welkom ${member.user.username} op Tricraft!`);
});

// 🎟️ TICKET PANEL COMMAND
client.on('messageCreate', async message => {
  if (message.content === "!ticketpanel") {

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('ticket_open')
        .setLabel('🎟️ Open Ticket')
        .setStyle(ButtonStyle.Primary)
    );

    message.channel.send({
      content: "Klik hieronder om een ticket te openen:",
      components: [row]
    });
  }
});

// 🎟️ BUTTON HANDLER
client.on('interactionCreate', async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'ticket_open') {

    const channel = await interaction.guild.channels.create({
      name: `ticket-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel]
        },
        {
          id: interaction.user.id,
          allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
        }
      ]
    });

    channel.send(`🎟️ Ticket van ${interaction.user}`);
    interaction.reply({ content: "Ticket aangemaakt!", ephemeral: true });
  }
});

client.login(process.env.TOKEN);
