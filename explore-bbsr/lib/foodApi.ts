import { apiRequest } from "./api";

export interface Food {
  _id: string;
  name: string;
  slug: string;
  category:
    | "odia"
    | "street-food"
    | "restaurant"
    | "sweets"
    | "snacks";
  description: string;
  shortDescription?: string;
  location: string;
  image?: string;
  highlights: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface FoodResponse {
  success: boolean;
  count: number;
  data: Food[];
}

// GET all food items
export const getFood = async (): Promise<FoodResponse> => {
  return apiRequest<FoodResponse>("/api/food");
};

// GET featured food items
export const getFeaturedFood = async (): Promise<FoodResponse> => {
  return apiRequest<FoodResponse>("/api/food/featured");
};

// GET food item by slug
export const getFoodBySlug = async (slug: string) => {
  return apiRequest<{ success: boolean; data: Food }>(
    `/api/food/slug/${encodeURIComponent(slug)}`
  );
};

// CREATE food item
export const createFood = async (food: Partial<Food>) => {
  return apiRequest<{ success: boolean; message: string; data: Food }>(
    "/api/food",
    {
      method: "POST",
      body: JSON.stringify(food),
    }
  );
};

// UPDATE food item
export const updateFood = async (
  id: string,
  food: Partial<Food>
) => {
  return apiRequest<{ success: boolean; message: string; data: Food }>(
    `/api/food/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(food),
    }
  );
};

// DELETE food item
export const deleteFood = async (id: string) => {
  return apiRequest<{ success: boolean; message: string }>(
    `/api/food/${id}`,
    {
      method: "DELETE",
    }
  );
};