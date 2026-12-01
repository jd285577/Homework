import { TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET } from '../../token.mjs';

const API_URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

export async function setCommands(commands) {
  const response = await fetch(`${API_URL}/setMyCommands`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ commands })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`Command setup failed: ${result.description ?? 'Unknown Telegram API error'}`);
  return result;
}

export async function setWebhook(webhookUrl) {
  const response = await fetch(`${API_URL}/setWebhook`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: `${webhookUrl}/telegram/webhook`, secret_token: TELEGRAM_WEBHOOK_SECRET })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`Webhook setup failed: ${result.description ?? 'Unknown Telegram API error'}`);
  return result;
}

export async function sendMessage(chatId, text) {
  const response = await fetch(`${API_URL}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text })
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Telegram API error: ${details}`);
  }
}
