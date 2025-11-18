
require("dotenv").config();
const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel],
});

// Channels where BigBull will chat randomly
const CHAT_CHANNEL_IDS = [
  // "CHANNEL_ID_1",
  // "CHANNEL_ID_2",
];

// Random bull-style messages
const idleLines = [
  "The herd that checks futures before coffee wins. 🐂📈",
  "Red days make millionaires who don’t panic sell.",
  "If you aren’t journaling your trades, you’re gambling in HD.",
  "AI isn’t a bubble; it’s the new infrastructure of the economy. 🤖",
  "BigBull rule: never marry a ticker — date it with a stop-loss.",
];

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function bigBullReply(message) {
  const content = message.content.toLowerCase();

  if (content.includes("amd")) return "AMD’s just warming up. 🐂🔥";
  if (content.includes("nvda") || content.includes("nvidia"))
    return "NVIDIA is the casino AND the house. Guess who wins long term?";
  if (content.includes("btc") || content.includes("bitcoin"))
    return "Bitcoin doesn’t care about your feelings. Size the position right.";
  if (content.includes("help"))
    return "Start with discipline. Then we talk charts. 🐂";

  return randomFrom([
    "You rang? What are you trading today?",
    "Risk-on? Risk-off? Depends on your conviction. 👀",
    "Trend is your friend unless you fight it like Red.",
    "Stay focused, the herd moves fast.",
  ]);
}

client.on("ready", () => {
  console.log(`BigBull is online as ${client.user.tag}`);

  client.user.setActivity("the markets", {
    type: 3, // watching
  });

  // Random chatter every 30 minutes
  setInterval(async () => {
    if (CHAT_CHANNEL_IDS.length === 0) return;
    const channel = await client.channels
      .fetch(randomFrom(CHAT_CHANNEL_IDS))
      .catch(() => null);
    if (!channel || !channel.isTextBased()) return;
    channel.send(randomFrom(idleLines));
  }, 1000 * 60 * 30);
});

client.on("messageCreate", (msg) => {
  if (msg.author.bot) return;

  const mentioned = msg.mentions.has(client.user);
  const prefix = msg.content.startsWith("!bb");

  if (!mentioned && !prefix) return;

  msg.reply(bigBullReply(msg));
});

client.login(process.env.DISCORD_TOKEN);
