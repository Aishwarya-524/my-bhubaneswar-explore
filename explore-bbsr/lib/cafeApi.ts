
import { apiRequest } from "./api";

export interface Cafe {
  _id: string;
  name: string;
  slug: string;
  category:
    | "coffee"
    | "bakery"
    | "dessert"
    | "restaurant"
    | "rooftop";
  description: string;
  shortDescription?: string;
  location: string;
  image?: string;
  highlights: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CafeResponse {
  success: boolean;
  count: number;
  data: Cafe[];
}

// Get all cafes with optional filters
export const getCafes = async (
  filters?: { category?: string; search?: string }
): Promise<CafeResponse> => {
  const params = new URLSearchParams();

  if (filters?.category) {
    params.set("category", filters.category);
  }

  if (filters?.search) {
    params.set("search", filters.search);
  }

  const query = params.toString();

  return apiRequest<CafeResponse>(
    `/api/cafes${query ? `?${query}` : ""}`
  );
};

// Get featured cafes
export const getFeaturedCafes = async (): Promise<CafeResponse> => {
  return apiRequest("/api/cafes/featured");
};

// Get cafe by ID
export const getCafeById = async (
  id: string
): Promise<{ success: boolean; data: Cafe }> => {
  return apiRequest(`/api/cafes/${id}`);
};

// Get cafe by slug
export const getCafeBySlug = async (
  slug: string
): Promise<{ success: boolean; data: Cafe }> => {
  return apiRequest(
    `/api/cafes/slug/${encodeURIComponent(slug)}`
  );
};

// Create cafe
export const createCafe = async (
  cafe: Partial<Cafe>
): Promise<{ success: boolean; message: string; data: Cafe }> => {
  return apiRequest("/api/cafes", {
    method: "POST",
    body: JSON.stringify(cafe),
  });
};

// Update cafe
export const updateCafe = async (
  id: string,
  cafe: Partial<Cafe>
): Promise<{ success: boolean; message: string; data: Cafe }> => {
  return apiRequest(`/api/cafes/${id}`, {
    method: "PUT",
    body: JSON.stringify(cafe),
  });
};

// Delete cafe
export const deleteCafe = async (
  id: string
): Promise<{ success: boolean; message: string; data: Cafe }> => {
  return apiRequest(`/api/cafes/${id}`, {
    method: "DELETE",
  });
};
