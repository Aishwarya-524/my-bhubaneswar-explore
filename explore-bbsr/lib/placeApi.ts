import { apiRequest } from "./api";

// Place data type
export interface Place {
  _id: string;
  name: string;
  slug: string;
  category: "temples" | "heritage" | "nature" | "shopping";
  description: string;
  shortDescription?: string;
  location: string;
  image?: string;
  highlights: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

// API response type
interface PlacesResponse {
  success: boolean;
  count: number;
  totalPlaces: number;
  totalPages: number;
  currentPage: number;
  data: Place[];
}

// Get all places
export const getPlaces = async (): Promise<PlacesResponse> => {
  return apiRequest<PlacesResponse>("/api/places");
};

// Get featured places
export const getFeaturedPlaces = async (): Promise<{
  success: boolean;
  count: number;
  data: Place[];
}> => {
  return apiRequest("/api/places/featured");
};

// Get a single place by ID
export const getPlaceById = async (
  id: string
): Promise<{ success: boolean; data: Place }> => {
  return apiRequest(`/api/places/${id}`);
};

// Get a single place by slug
export const getPlaceBySlug = async (
  slug: string
): Promise<{ success: boolean; data: Place }> => {
  return apiRequest(
    `/api/places/slug/${encodeURIComponent(slug)}`
  );
};

// Create a new place
export const createPlace = async (
  place: Partial<Place>
): Promise<{ success: boolean; message: string; data: Place }> => {
  return apiRequest("/api/places", {
    method: "POST",
    body: JSON.stringify(place),
  });
};

// Update an existing place
export const updatePlace = async (
  id: string,
  place: Partial<Place>
): Promise<{ success: boolean; message: string; data: Place }> => {
  return apiRequest(`/api/places/${id}`, {
    method: "PUT",
    body: JSON.stringify(place),
  });
};

// Delete a place
export const deletePlace = async (
  id: string
): Promise<{ success: boolean; message: string }> => {
  return apiRequest(`/api/places/${id}`, {
    method: "DELETE",
  });
};