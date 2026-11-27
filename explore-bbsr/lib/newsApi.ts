
import { apiRequest } from "./api";

export type NewsCategory =
  | "city-updates"
  | "culture"
  | "tourism"
  | "community";

export interface NewsArticle {
  _id: string;
  title: string;
  slug: string;
  category: NewsCategory;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  featured: boolean;
  publishedAt: string | null;
  status: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}

interface NewsResponse {
  success: boolean;
  count: number;
  data: NewsArticle[];
}

interface SingleNewsResponse {
  success: boolean;
  data: NewsArticle;
}

interface NewsMutationResponse {
  success: boolean;
  message: string;
  data: NewsArticle;
}

// PUBLIC: Get published news only
export const getNewsArticles = async (): Promise<NewsResponse> =>
  apiRequest<NewsResponse>("/api/news");

// ADMIN: Get all news or filter by status
export const getAdminNewsArticles = async (
  status: "all" | "published" | "draft" = "all"
): Promise<NewsResponse> =>
  apiRequest<NewsResponse>(`/api/news/admin?status=${status}`);

// PUBLIC: Get featured published news
export const getFeaturedNews = async (): Promise<NewsResponse> =>
  apiRequest<NewsResponse>("/api/news/featured");

// PUBLIC: Get published news by slug
export const getNewsBySlug = async (
  slug: string
): Promise<SingleNewsResponse> =>
  apiRequest<SingleNewsResponse>(
    `/api/news/slug/${encodeURIComponent(slug)}`
  );

// ADMIN: Get news by ID
export const getNewsById = async (
  id: string
): Promise<SingleNewsResponse> =>
  apiRequest<SingleNewsResponse>(`/api/news/${id}`);

// CREATE news article
export const createNewsArticle = async (
  article: Partial<NewsArticle>
): Promise<NewsMutationResponse> =>
  apiRequest<NewsMutationResponse>("/api/news", {
    method: "POST",
    body: JSON.stringify(article),
  });

// UPDATE news article
export const updateNewsArticle = async (
  id: string,
  article: Partial<NewsArticle>
): Promise<NewsMutationResponse> =>
  apiRequest<NewsMutationResponse>(`/api/news/${id}`, {
    method: "PUT",
    body: JSON.stringify(article),
  });

// DELETE news article
export const deleteNewsArticle = async (
  id: string
): Promise<NewsMutationResponse> =>
  apiRequest<NewsMutationResponse>(`/api/news/${id}`, {
    method: "DELETE",
  });
