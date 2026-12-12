import { config } from "../config.mjs";

export const telegramApiBotClient = {
  baseUrl: config.telegramToken ? `https://api.telegram.org/bot${config.telegramToken}` : null,

  async getUpdates(offset) {
    if (!this.baseUrl) return [];

    try {
      const response = await fetch(`${this.baseUrl}/getUpdates?offset=${offset}`);
      if (!response.ok) return [];

      let data;
      try {
        data = await response.json();
      } catch {
        return [];
      }

      return Array.isArray(data.result) ? data.result : [];
    } catch {
      return [];
    }
  },

  async sendMessage({ chatId, text }) {
    if (!this.baseUrl) return { ok: false, type: "invalid_config", description: "Telegram token is not configured" };

    let response;
    try {
      response = await fetch(`${this.baseUrl}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
    } catch {
      return { ok: false, type: "network_error", description: "Failed to reach Telegram API" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { ok: false, type: "invalid_response", description: "Telegram API returned invalid JSON" };
    }

    if (!response.ok || data.ok !== true) {
      return { ok: false, type: "api_error", status: response.status, description: data.description || "Telegram API returned an error" };
    }

    return data;
  },

  async sendPhoto({ chatId, photoUrl }) {
    if (!this.baseUrl) return { ok: false, type: "invalid_config", description: "Telegram token is not configured" };

    let response;
    try {
      response = await fetch(`${this.baseUrl}/sendPhoto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, photo: photoUrl }),
      });
    } catch {
      return { ok: false, type: "network_error", description: "Failed to reach Telegram API" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { ok: false, type: "invalid_response", description: "Telegram API returned invalid JSON" };
    }

    if (!response.ok || data.ok !== true) {
      return { ok: false, type: "api_error", status: response.status, description: data.description || "Telegram API returned an error" };
    }

    return data;
  },

  async setWebhook(webhookUrl) {
    if (!this.baseUrl) return { ok: false, type: "invalid_config", description: "Telegram token is not configured" };

    let response;
    try {
      response = await fetch(`${this.baseUrl}/setWebhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: `${webhookUrl.replace(/\/$/, "")}/telegram/webhook`,
          secret_token: config.telegramWebhookSecret,
        }),
      });
    } catch {
      return { ok: false, type: "network_error", description: "Failed to reach Telegram API" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { ok: false, type: "invalid_response", description: "Telegram API returned invalid JSON" };
    }

    if (!response.ok || data.ok !== true) {
      return { ok: false, type: "api_error", status: response.status, description: data.description || "Telegram API returned an error" };
    }

    return data;
  },

  async setMyCommands() {
    if (!this.baseUrl) return { ok: false, type: "invalid_config", description: "Telegram token is not configured" };

    let response;
    try {
      response = await fetch(`${this.baseUrl}/setMyCommands`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commands: [
            { command: "start", description: "Начать работу" },
            { command: "convert", description: "Конвертировать валюту" },
            { command: "weather", description: "Показать погоду" },
            { command: "joke", description: "Рассказывать шутку" },
            { command: "dog", description: "Показать фото собаки" },
          ],
        }),
      });
    } catch {
      return { ok: false, type: "network_error", description: "Failed to reach Telegram API" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { ok: false, type: "invalid_response", description: "Telegram API returned invalid JSON" };
    }

    if (!response.ok || data.ok !== true) {
      return { ok: false, type: "api_error", status: response.status, description: data.description || "Telegram API returned an error" };
    }

    return data;
  },
};
