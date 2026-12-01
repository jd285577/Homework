import { serve } from '@hono/node-server';
import { app } from './presentation/app.js';
import { setCommands, setWebhook } from './adapters/telegram-api.js';
import { TELEGRAM_WEBHOOK_URL } from '../urls.mjs';
import { commandRegistry } from './presentation/commands/command-registry.js';

const port = Number(process.env.PORT ?? 3000);

serve({ fetch: app.fetch, port }, async () => {
  console.log(`Telegram weather bot listening on http://localhost:${port}`);

  try {
    await setCommands(commandRegistry.map(({ command, description }) => ({ command, description })));
    console.log('Telegram commands configured successfully');

    await setWebhook(TELEGRAM_WEBHOOK_URL);
    console.log('Telegram webhook configured successfully');
  } catch (error) {
    console.error(error.message);
  }
});
