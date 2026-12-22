export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const endpoint = "/location-area/";
    const options = { method: "GET" };

    try {
      const response = await fetch(
        pageURL ?? PokeAPI.baseURL + endpoint,
        options,
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      return {
        count: data["count"],
        next: data["next"],
        previous: data["previous"],
        results: (data["results"] ?? []).map((e: any) => ({
          name: e["name"],
        })),
      };
    } catch (error) {
      throw error;
    }
  }
}

export type ShallowLocations = {
  count: number;
  next?: string;
  previous?: string;
  results: Location[];
};

export type Location = {
  name: string;
};
