
import { places } from "@/data/places";
import { foodPlaces } from "@/data/food";
import { cafes } from "@/data/cafes";
import { newsArticles } from "@/data/news";
import { events } from "@/data/events";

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

export const searchItems: SearchItem[] = [
  ...places.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription,
    category: "places" as const,
    href: `/places/${item.slug}`,
    location: item.location,
  })),

  ...foodPlaces.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription,
    category: "food" as const,
    href: `/food/${item.slug}`,
    location: item.location,
  })),

  ...cafes.map((item) => ({
    id: item.slug,
    title: item.name,
    description: item.shortDescription,
    category: "cafes" as const,
    href: `/cafes/${item.slug}`,
    location: item.location,
  })),

  ...newsArticles
    .filter((item) => item.status === "published")
    .map((item) => ({
      id: item.slug,
      title: item.title,
      description: item.excerpt,
      category: "news" as const,
      href: `/news/${item.slug}`,
    })),

  ...events
    .filter((item) => item.status === "published")
    .map((item) => ({
      id: item.slug,
      title: item.title,
      description: item.excerpt,
      category: "events" as const,
      href: `/events/${item.slug}`,
      location: item.venue,
    })),
];

export const searchCategoryLabels: Record<SearchCategory, string> = {
  places: "Places",
  food: "Food",
  cafes: "Cafes",
  news: "News",
  events: "Events",
};
