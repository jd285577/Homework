import { Hono } from 'hono';
import { TELEGRAM_WEBHOOK_SECRET } from '../../../token.mjs';
import { routeCommand } from '../commands/command-router.js';

export const telegramWebhookHandler = new Hono();

telegramWebhookHandler.post('/telegram/webhook', async (c) => {
  if (c.req.header('X-Telegram-Bot-Api-Secret-Token') !== TELEGRAM_WEBHOOK_SECRET) {
    return c.json({ error: 'Forbidden' }, 403);
  }

  const update = await c.req.json();
  const message = update.message;
  const chatId = message?.chat?.id;
  const text = message?.text?.trim();
  if (!chatId || !text) return c.json({ ok: true });

  await routeCommand(chatId, text);
  return c.json({ ok: true });
});
