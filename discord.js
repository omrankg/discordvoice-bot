require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.once("ready", async () => {
    console.log(`${client.user.tag} ist online!`);

    const guild = client.guilds.cache.get("1521968473410900108");
    const channel = guild.channels.cache.get("1521968474283311230");

    joinVoiceChannel({
        channelId: channel.id,
        guildId: guild.id,
        adapterCreator: guild.voiceAdapterCreator,
        selfDeaf: false,
    });

    console.log("Bot ist dem Sprachkanal beigetreten.");
});

if (!process.env.TOKEN) {
    console.error("Kein TOKEN in der Umgebung gefunden. Bitte in der .env-Datei ergänzen.");
    process.exit(1);
}

client.login(process.env.TOKEN);