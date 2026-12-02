import { Hono } from "hono";
import { TELEGRAM_WEBHOOK_SECRET } from "../../token.mjs";
import { echoMessageUseCase } from "../application/echo-use-case.mjs";

export const telegramWebhookRoutes = new Hono();

telegramWebhookRoutes.use("*", async (context, next) => {
  const secretToken = context.req.header("X-Telegram-Bot-Api-Secret-Token");

  if (secretToken !== TELEGRAM_WEBHOOK_SECRET) {
    return context.json({ message: "Неверный секрет" }, 403);
  }

  await next();
});

telegramWebhookRoutes.post("/", async (context) => {
  const update = await context.req.json();
  console.log("webhook", update);

  if (update.message?.text) {
    await echoMessageUseCase.execute({
      chatId: update.message.chat.id,
      text: update.message.text,
    });
  }

  return context.json({ ok: true });
});
