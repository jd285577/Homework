import { WEATHER_API_KEY } from "../../token.mjs";

export const weatherApiClient = {
  async getWeather(city) {
    if (!WEATHER_API_KEY) {
      return { type: "unavailable", status: 401 };
    }

    const url = new URL("https://api.weatherapi.com/v1/current.json");
    url.searchParams.set("key", WEATHER_API_KEY);
    url.searchParams.set("q", city);
    url.searchParams.set("lang", "ru");

    let response;
    try {
      response = await fetch(url);
    } catch {
      return { type: "unavailable", reason: "network_error" };
    }

    if (response.status === 400) {
      try {
        const errorData = await response.json();
        if (errorData?.error?.code === 1006) {
          return { type: "city_not_found", status: 400 };
        }
      } catch {}

      return { type: "unavailable", status: response.status };
    }

    if (!response.ok) {
      return { type: "unavailable", status: response.status };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { type: "invalid_response" };
    }

    const isValidResponse =
      typeof data?.location?.name === "string" &&
      typeof data?.location?.country === "string" &&
      typeof data?.location?.localtime === "string" &&
      typeof data?.current?.temp_c === "number" &&
      typeof data?.current?.feelslike_c === "number" &&
      typeof data?.current?.condition?.text === "string" &&
      typeof data?.current?.wind_kph === "number" &&
      typeof data?.current?.humidity === "number";

    if (!isValidResponse) {
      return { type: "invalid_response" };
    }

    return { type: "success", data };
  },
};
