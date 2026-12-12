import { Hono } from "hono";
import { telegramWebhookRoutes } from "./telegram-webhook-handler.mjs";

export const httpApp = new Hono();

httpApp.get("/health", (context) =>
  context.json({ status: "ok" }),
);

httpApp.route("/telegram/webhook", telegramWebhookRoutes);

httpApp.notFound((context) =>
  context.json({ message: "Страница не найдена", code: 404 }, 404),
);
