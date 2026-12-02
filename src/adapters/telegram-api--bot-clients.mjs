import { TELEGRAM_TOKEN, TELEGRAM_WEBHOOK_SECRET } from "../../token.mjs";

export const telegramApiBotClient = {
  baseUrl: `https://api.telegram.org/bot${TELEGRAM_TOKEN}`,

  async getUpdates(offset) {
    const response = await fetch(`${this.baseUrl}/getUpdates?offset=${offset}`);
    const data = await response.json();

    return data.result;
  },

  async sendMessage({ chatId, text }) {
    const response = await fetch(`${this.baseUrl}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `Получено сообщение с текстом: "${text}"`,
      }),
    });

    return response.json();
  },

  async setWebhook(webhookUrl) {
    const response = await fetch(`${this.baseUrl}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: `${webhookUrl}/telegram/webhook`,
        secret_token: TELEGRAM_WEBHOOK_SECRET,
      }),
    });

    return response.json();
  },
};
