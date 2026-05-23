const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  // السيرفر
  const guild = client.guilds.cache.get('1439027971150057577');

  // الروم الصوتي
  const channel = guild.channels.cache.get('1439027972412669975');

  joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: false
  });

  console.log('Bot joined voice channel');
});

client.login('MTUwNzc1NTEyNzA3MzkzNTQzMA.GPc0xk.TQxYfh56mn7HOp_1M8AMOIxDK17id-VSi57_YM');