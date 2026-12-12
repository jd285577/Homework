import { serve } from "@hono/node-server";
import { config } from "./config.mjs";
import { telegramApiBotClient } from "./adapters/telegram-api--bot-clients.mjs";
import { httpApp } from "./presentation/http-app.mjs";

serve({ fetch: httpApp.fetch, port: config.port }, async () => {
  console.log(`Server listening on http://localhost:${config.port}`);

  const commandsResult = await telegramApiBotClient.setMyCommands();
  console.log("Telegram commands", commandsResult);

  if (config.webhookUrl) {
    const result = await telegramApiBotClient.setWebhook(config.webhookUrl);
    console.log(config.webhookUrl);
    console.log("Webhook", result);
  } else {
    console.log("WEBHOOK_URL is not configured; webhook registration skipped.");
  }
});
