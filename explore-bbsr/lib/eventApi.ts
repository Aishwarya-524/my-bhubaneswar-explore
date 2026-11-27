
import { apiRequest } from "./api";

export type EventCategory =
  | "cultural"
  | "music"
  | "food"
  | "community"
  | "exhibition";

export interface CityEvent {
  _id: string;
  title: string;
  slug: string;
  category: EventCategory;
  description: string;
  excerpt: string;
  venue: string;
  image: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  price: string;
  featured: boolean;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

interface EventResponse {
  success: boolean;
  count: number;
  data: CityEvent[];
}

interface SingleEventResponse {
  success: boolean;
  data: CityEvent;
}

interface EventMutationResponse {
  success: boolean;
  message: string;
  data: CityEvent;
}

// GET all events
export const getEvents = async (): Promise<EventResponse> =>
  apiRequest<EventResponse>("/api/events");

// GET published events
export const getPublishedEvents = async (): Promise<EventResponse> =>
  apiRequest<EventResponse>("/api/events/published");

// GET featured events
export const getFeaturedEvents = async (): Promise<EventResponse> =>
  apiRequest<EventResponse>("/api/events/featured");

// GET event by slug
export const getEventBySlug = async (
  slug: string
): Promise<SingleEventResponse> =>
  apiRequest<SingleEventResponse>(
    `/api/events/slug/${encodeURIComponent(slug)}`
  );

// GET event by ID
export const getEventById = async (
  id: string
): Promise<SingleEventResponse> =>
  apiRequest<SingleEventResponse>(`/api/events/${id}`);

// CREATE event
export const createEvent = async (
  event: Partial<CityEvent>
): Promise<EventMutationResponse> =>
  apiRequest<EventMutationResponse>("/api/events", {
    method: "POST",
    body: JSON.stringify(event),
  });

// UPDATE event
export const updateEvent = async (
  id: string,
  event: Partial<CityEvent>
): Promise<EventMutationResponse> =>
  apiRequest<EventMutationResponse>(`/api/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(event),
  });

// DELETE event
export const deleteEvent = async (
  id: string
): Promise<EventMutationResponse> =>
  apiRequest<EventMutationResponse>(`/api/events/${id}`, {
    method: "DELETE",
  });
