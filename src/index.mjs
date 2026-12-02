import { serve } from "@hono/node-server";
import { telegramApiBotClient } from "./adapters/telegram-api--bot-clients.mjs";
import { httpApp } from "./presentation/http-app.mjs";

const port = Number(process.env.PORT) || 3002;

serve({ fetch: httpApp.fetch, port }, async () => {
  console.log(`Server listening on http://localhost:${port}`);

  const webhookUrl = "https://proc-drama-polls-dramatically.trycloudflare.com";

  const result = await telegramApiBotClient.setWebhook(webhookUrl);
  console.log(result);
});
