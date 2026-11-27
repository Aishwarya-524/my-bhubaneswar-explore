
import { getPlaces } from "./placeApi";
import { getFood } from "./foodApi";
import { getCafes } from "./cafeApi";
import { getNewsArticles } from "./newsApi";
import { getPublishedEvents } from "./eventApi";

export type SearchCategory =
  | "places"
  | "food"
  | "cafes"
  | "news"
  | "events";

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  category: SearchCategory;
  href: string;
  location?: string;
}

export const searchCategoryLabels: Record<SearchCategory, string> = {
  places: "Places",
  food: "Food",
  cafes: "Cafes",
  news: "News",
  events: "Events",
};

// Fetch and combine results from all five APIs
export const getSearchItems = async (): Promise<SearchItem[]> => {
  const [
    placesResponse,
    foodResponse,
    cafesResponse,
    newsResponse,
    eventsResponse,
  ] = await Promise.all([
    getPlaces(),
    getFood(),
    getCafes(),
    getNewsArticles(),
    getPublishedEvents(),
  ]);

  const placeItems: SearchItem[] = placesResponse.data.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription || item.description,
    category: "places",
    href: `/places/${item.slug}`,
    location: item.location,
  }));

  const foodItems: SearchItem[] = foodResponse.data.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription || item.description,
    category: "food",
    href: `/food/${item.slug}`,
    location: item.location,
  }));

  const cafeItems: SearchItem[] = cafesResponse.data.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription || item.description,
    category: "cafes",
    href: `/cafes/${item.slug}`,
    location: item.location,
  }));

  const newsItems: SearchItem[] = newsResponse.data.map((item) => ({
    id: item.slug,
    title: item.title,
    description: item.excerpt,
    category: "news",
    href: `/news/${item.slug}`,
  }));

  const eventItems: SearchItem[] = eventsResponse.data.map((item) => ({
    id: item.slug,
    title: item.title,
    description: item.excerpt,
    category: "events",
    href: `/events/${item.slug}`,
    location: item.venue,
  }));

  return [
    ...placeItems,
    ...foodItems,
    ...cafeItems,
    ...newsItems,
    ...eventItems,
  ];
};

// Search and filter combined results
export const searchItemsFromApi = (
  items: SearchItem[],
  query: string,
  category: "all" | SearchCategory
): SearchItem[] => {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      category === "all" || item.category === category;

    const searchableText = [
      item.title,
      item.description,
      item.location ?? "",
      searchCategoryLabels[item.category],
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      normalizedQuery === "" ||
      searchableText.includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
};
