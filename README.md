# Telegram Weather and Currency Bot

JavaScript Hono project with a simplified clean architecture: `presentation`, `application`, and `adapters`.

## External APIs

- Weather: WeatherAPI.com
- Currency: Frankfurter API

## Telegram commands

- `/start` — приветствует пользователя и показывает доступные команды.
- `/weather <город>` — показывает текущую погоду в указанном городе.
  - Пример: `/weather London`
- `/convert <сумма> <валюта>` — конвертирует указанную сумму в доллары США по актуальному курсу.
  - Пример: `/convert 100 EUR`

## Run

```powershell
npm install
npm start
```

The application configures its Telegram webhook during startup using the URL from `TELEGRAM_WEBHOOK_URL` in `urls.mjs`.
