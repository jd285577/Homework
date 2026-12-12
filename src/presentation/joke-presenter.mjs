export const jokePresenter = {
  jokeSuccess({ joke }) {
    if (joke.type === "twopart") {
      return `😄 ${joke.setup}\n\n${joke.delivery}`;
    }

    return `😄 ${joke.joke}`;
  },

  invalidJokeRequest() {
    return "🤔 Не понял запрос.\nФормат: /joke или /joke <категория>\nНапример: /joke programming";
  },

  jokeCategoryNotFound({ category }) {
    return `❌ Не нашёл шуток в категории «${category}».\nФормат: /joke или /joke <категория>\nНапример: /joke programming`;
  },

  jokeUnavailable() {
    return "⚠️ Сервис шуток сейчас недоступен, попробуй позже.";
  },
};
