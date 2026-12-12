export const dogApiClient = {
  async getRandomDogImage() {
    let response;
    try {
      response = await fetch("https://dog.ceo/api/breeds/image/random");
    } catch {
      return { type: "unavailable", reason: "network_error" };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { type: "invalid_response", status: response.status };
    }

    if (!response.ok || data?.status !== "success") {
      return { type: "unavailable", status: response.status };
    }

    if (typeof data.message !== "string" || !data.message.trim()) {
      return { type: "invalid_response", status: response.status };
    }

    return { type: "success", imageUrl: data.message.trim() };
  },
};
