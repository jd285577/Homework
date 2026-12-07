import { Hono } from "hono";
import { TELEGRAM_WEBHOOK_SECRET } from "../../token.mjs";
import { startBotUseCase } from "../application/start-bot-use-case.mjs";
import { convertCurrencyUseCase } from "../application/convert-currency-use-case.mjs";
import { checkWeatherUseCase } from "../application/weather-use-case.mjs";
import { requestHelpUseCase } from "../application/request-help-use-case.mjs";

export const telegramWebhookRoutes = new Hono();

const parseTelegramCommand = (text) => {
  if (typeof text !== "string") {
    return { command: undefined };
  }

  const words = text.trim().split(/\s+/).filter(Boolean);
  const [rawCommand, ...parameters] = words;

  if (!rawCommand?.startsWith("/")) {
    return { command: undefined };
  }

  const command = rawCommand
    .slice(1)
    .replace(/@[\w]+$/, "")
    .toLowerCase();

  if (command === "convert") {
    return {
      command,
      amountText: parameters[0],
      base: parameters[1],
      quote: parameters[2],
      parameterCount: parameters.length,
    };
  }

  if (command === "weather") {
    return {
      command,
      city: parameters.join(" ").trim() || undefined,
    };
  }

  if (command === "start") {
    return { command };
  }

  return { command: undefined };
};

telegramWebhookRoutes.use("*", async (context, next) => {
  const secretToken = context.req.header("X-Telegram-Bot-Api-Secret-Token");

  if (!TELEGRAM_WEBHOOK_SECRET || secretToken !== TELEGRAM_WEBHOOK_SECRET) {
    return context.json({ message: "Неверный секрет" }, 403);
  }

  await next();
});

telegramWebhookRoutes.post("/", async (context) => {
  try {
    const update = await context.req.json();

    if (update.message) {
      const chatId = update.message.chat.id;
      const firstName = update.message.from?.first_name;
      const parsedCommand = parseTelegramCommand(update.message.text);

      switch (parsedCommand.command) {
        case "start":
          await startBotUseCase.execute({
            chatId,
            firstName,
          });
          break;

        case "convert":
          await convertCurrencyUseCase.execute({
            chatId,
            amountText: parsedCommand.amountText,
            base: parsedCommand.base,
            quote: parsedCommand.quote,
            parameterCount: parsedCommand.parameterCount,
          });
          break;

        case "weather":
          await checkWeatherUseCase.execute({
            chatId,
            city: parsedCommand.city,
          });
          break;

        default:
          await requestHelpUseCase.execute({
            chatId,
          });
      }
    }
  } catch (error) {
    console.error("Webhook update handling failed:", error?.message || error);
  }

  return context.json({ ok: true });
});
