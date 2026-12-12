# AGENTS.md

## Назначение

Этот документ фиксирует архитектурные договорённости проекта для автоматических и человеческих изменений.

Проект временно реализован в упрощённой трёхслойной архитектуре:

| Слой | Папка | Ответственность | Пример |
|---|---|---|---|
| Presentation | `presentation/` | Принимать вход, фильтровать неактуальные обновления, разбирать текст команды в простые данные use case, формировать текст ответа через presenter и вызывать use case | `telegramWebhookRoutes`, `convertCurrencyPresenter` |
| Application | `application/` | Реализовать use case: принять прикладные данные, выполнить бизнес-сценарий и определить, какой presenter-метод должен отобразить результат. Временный вариант отправляет ответ через Telegram adapter | `convertCurrencyUseCase` |
| Adapters | `adapters/` | Выполнять I/O с внешними системами и Telegram | `telegramApiBotClient`, `frankfurterApiClient`, `weatherApiClient` |

## Правило зависимостей

Текущие разрешённые зависимости:

- `presentation/` не импортирует `adapters/`.
- `adapters/` не импортирует `presentation/` или `application/`.
- `application/` не импортирует `presentation/`.
- Единственное временное исключение: application use case может импортировать свой presenter из `presentation/` и передать ему результат.

Это исключение не отменяет правила separation of concerns внутри presentation:

- presenter не выполняет I/O;
- presenter не вызывает внешние API;
- presenter не принимает решения о курсе, погоде или валидности сценария;
- presenter принимает простые прикладные данные и возвращает строку ответа;
- use case принимает решение о выбранном сценарии и передаёт presenter соответствующий результат.

## Presenter-контракты

Каждый presenter относится к одному use case и находится в `presentation/`.

### Именование методов

Методы presenter именуются по прикладному результату, а не по HTTP, Telegram или внешнему API:

- `converted`;
- `invalidRequest`;
- `unknownCurrency`;
- `currencyUnavailable`;
- `currencyInvalidResponse`;
- `weatherSuccess`;
- `invalidWeatherRequest`;
- `weatherCityNotFound`;
- `weatherUnavailable`;
- `weatherInvalidResponse`;
- `jokeSuccess`;
- `invalidJokeRequest`;
- `jokeCategoryNotFound`;
- `jokeUnavailable`;
- `dogUnavailable`;
- `photoSendFailed`;
- `started`;
- `helpRequested`.

Методы могут принимать примитивы или простые данные с use case. Они не принимают Telegram update и не выполняют отправку.

## Application use cases

Use case:

- валидирует прикладные аргументы, если валидация относится к сценарию;
- вызывает необходимые external adapters;
- определяет прикладной результат;
- передаёт данные presenter-методу;
- временно может использовать Telegram adapter для отправки результата.

Use case не разбирает Telegram-синтаксис `/convert`, `/weather`, имена ботов и прочие presentation-only детали.

Use case не содержит строк форматирования пользовательского ответа, если presenter уже передан и доступен во временном исключении.

## Presentation

Telegram webhook handler:

- принимает Telegram update;
- проверяет секрет webhook;
- игнорирует update без нового текстового сообщения;
- нормализует Telegram-команду с учётом регистра и суффикса `@botName`;
- разбирает параметры команды в простые аргументы use case;
- передаёт соответствующий presenter use case;
- вызывает use case и не содержит прикладной логики внешних сервисов.

Для неизвестных команд и обычных текстовых сообщений вызывается существующий `requestHelpUseCase`.

## Adapters

Adapter:

- работает с одним внешним сервисом или протоколом;
- преобразует HTTP/SDK/Telegram API в простые прикладные объекты или строки результата;
- не разбирает пользовательские Telegram-команды;
- не форматирует пользовательские ответы bot-сценарием;
- скрывает детали внешнего API от use cases.

## Planned evolution

Сейчас сознательно приняты следующие компромиссы:

- use case знает про Telegram и временно получает `chatId`;
- application use case временно импортирует свой presenter из `presentation/`;
- `chatId` временно является идентификатором получателя ответа;
- presenter временно формирует текст результата непосредственно в application use case через его прикладные методы.

Правило именования временных presenters:

- Файл: `<scenario>Presenter.mjs`;
- Экспорт: `<scenario>Presenter`;
- Пример: `convertCurrencyPresenter`;
- Допустимые presenters: `startBotPresenter`, `convertCurrencyPresenter`, `weatherPresenter`, `jokePresenter`, `dogPresenter`, `requestHelpPresenter`;
- Не создаётся неиспользуемый общий универсальный форматтер.

Позднее архитектура должна перейти к ports и dependency inversion:

- в `application/` определить нейтральный port отправки сообщений;
- в `application/` определять interface presenter или response presenter port;
- presentation реализовать Telegram-specific presenter через port;
- инфраструктурный слой реализовать Telegram sender adapter;
- chatId заменить на нейтральный `recipientId`;
- application use case перестать импортировать `presentation/` и `adapters/`;
- dependencies должны собираться только в composition root;
- временное исключение application → presentation должно исчезнуть.

До выполнения Planned evolution запрещено использовать временное исключение application → presentation как основание для появления лишних use cases или повторной разбивки уже существующих use cases.

## Запреты

Не создавать use case только ради отправки сообщения, форматирования, роутинга или шаблона ответа.

Не импортировать presentation-модули в application вне временного исключения.

Не импортировать adapters в presentation.

Не сохранять исходный echo use case и echo-ответы в рабочей реализации.

Не фиксировать токены, ключи API и webhook-секреты в репозитории. Секреты остаются в игнорируемом `token.mjs` или переменных окружения.
