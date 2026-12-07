import "dotenv/config";
import { serve } from "@hono/node-server";
import { telegramApiBotClient } from "./adapters/telegram-api--bot-clients.mjs";
import { httpApp } from "./presentation/http-app.mjs";

const port = Number(process.env.PORT) || 3002;

serve({ fetch: httpApp.fetch, port }, async () => {
  console.log(`Server listening on http://localhost:${port}`);

  if (process.env.WEBHOOK_URL) {
    const result = await telegramApiBotClient.setWebhook(process.env.WEBHOOK_URL);
    console.log(result);
  } else {
    console.log("WEBHOOK_URL is not configured; webhook registration skipped.");
  }
});
