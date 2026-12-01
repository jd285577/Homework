import { Hono } from 'hono';
import { telegramRoute } from './routes/telegram.js';

export const app = new Hono();

app.get('/', (c) => c.json({ status: 'ok', service: 'Telegram weather and currency bot' }));
app.route('/', telegramRoute);

app.notFound((c) => c.json({ error: 'Not found' }, 404));
