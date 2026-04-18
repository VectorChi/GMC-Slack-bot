require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

// Respond to /hello slash command
app.command('/hello', async ({ command, ack, say }) => {
  await ack();
  await say(`Hey <@${command.user_id}>! Hello from your Slack bot!`);
});

// Log all messages received in channels
app.message(async ({ message }) => {
  if (message.subtype) return; // skip bot messages and channel join/leave events
  console.log(`[Message] User=${message.user} Channel=${message.channel} Text="${message.text}"`);
});

(async () => {
  await app.start(process.env.PORT || 3000);
  console.log(`Slack bot is running on port ${process.env.PORT || 3000}`);
})();
