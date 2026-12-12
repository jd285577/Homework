export const jokeApiClient = {
  async getJoke(category) {
    const selectedCategory = typeof category === "string" && category.trim()
      ? encodeURIComponent(category.trim())
      : "Any";

    let response;
    try {
      response = await fetch(`https://v2.jokeapi.dev/joke/${selectedCategory}?safe-mode`);
    } catch {
      return { type: "unavailable", reason: "network_error" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { type: "invalid_response", status: response.status };
    }

    if (data?.error === true) {
      if (selectedCategory !== "Any" && response.status !== 429) {
        return { type: "category_not_found", category };
      }
      return { type: "unavailable", status: response.status };
    }

    if (!response.ok) {
      return { type: "unavailable", status: response.status };
    }

    if (data?.type === "single" && typeof data.joke === "string") {
      return { type: "success", joke: { type: "single", joke: data.joke } };
    }

    if (
      data?.type === "twopart" &&
      typeof data.setup === "string" &&
      typeof data.delivery === "string"
    ) {
      return {
        type: "success",
        joke: { type: "twopart", setup: data.setup, delivery: data.delivery },
      };
    }

    return { type: "invalid_response", status: response.status };
  },
};
