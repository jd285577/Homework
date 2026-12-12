# Telegram Bot

Telegram-бот с поддержкой команд: `/start`, `/convert`, `/weather`, `/joke`, `/dog`.

## Сценарии: сообщение → ожидаемый ответ

| Сообщение | Ожидаемый ответ |
|---|---|
| `/start` | 👋 Привет, <имя>! Я умею конвертировать валюты, показывать погоду, шутить и присылать фото собак.
Попробуй, например:
/convert 100 USD EUR
/weather Минск
/joke programming
/dog |
| `/convert 100 USD EUR` | 💱 100 USD = 92.404 EUR
Курс на 2026-12-12: 1 USD = 0.924 EUR |
| `/convert 100 USD unknown` | 🤔 Не понял запрос.
Формат: /convert <сумма> <из валюты> <в валюту>
Например: /convert 100 USD EUR |
| `/convert abc USD EUR` | 🤔 Не понял запрос.
Формат: /convert <сумма> <из валюты> <в валюту>
Например: /convert 100 USD EUR |
| `/weather Минск` | 🌤 Минск, Беларусь (2026-12-12 16:23)
Умеренный снегопад, -1.7°C (ощущается как -7°C)
Ветер 17.3 км/ч, влажность 94% |
| `/weather UnknownCity123` | ❌ Не нашёл город «UnknownCity123».
Формат: /weather <город>
Например: /weather Минск |
| `/joke` | 😄 .NET developers are picky when it comes to food.

They only like chicken NuGet. |
| `/joke programming` | 😄 Hey, wanna hear a joke?

Parsing HTML with regex. |
| `/joke unknown` | ❌ Не нашёл шуток в категории «setup».
Формат: /joke или /joke <категория>
Например: /joke programming |
| `/joke setup` | ❌ Не нашёл шуток в категории «setup».
Формат: /joke или /joke <категория>
Например: /joke programming |
| `/dog` | случайное фото собаки |
| `привет` | Рад буду помочь, выбери команду:
/convert <сумма> <из валюты> <в валюту> — конвертация, например /convert 100 USD EUR
/weather <город> — погода сейчас, например /weather Минск
/joke [категория] — шутка, например /joke programming
/dog — случайное фото собаки |
| (пустое сообщение) | не отправится |
| `/unknown_command` | Рад буду помочь, выбери команду:
/convert <сумма> <из валюты> <в валюту> — конвертация, например /convert 100 USD EUR
/weather <город> — погода сейчас, например /weather Минск
/joke [категория] — шутка, например /joke programming
/dog — случайное фото собаки |
