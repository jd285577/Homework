import { Hono } from 'hono';
import { telegramWebhookHandler } from '../handlers/telegram-webhook-handler.js';

export const telegramRoute = new Hono();

telegramRoute.route('/', telegramWebhookHandler);
