
import { apiRequest } from "./api";

export type TransportCategory =
  | "bus"
  | "railway"
  | "airport"
  | "local";

export interface TransportLink {
  label: string;
  url: string;
  description: string;
}

export interface TransportOption {
  _id?: string;
  id?: number;
  name: string;
  slug: string;
  category: TransportCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  highlights: string[];
  featured: boolean;
  usefulLinks: TransportLink[];
  createdAt?: string;
  updatedAt?: string;
}

interface TransportResponse {
  success: boolean;
  count: number;
  data: TransportOption[];
}

interface SingleTransportResponse {
  success: boolean;
  data: TransportOption;
}

interface DeleteTransportResponse {
  success: boolean;
  message: string;
}

// GET all transport options
export const getTransportOptions = async (): Promise<TransportResponse> =>
  apiRequest<TransportResponse>("/api/transport");

// GET featured transport options
export const getFeaturedTransport = async (): Promise<TransportResponse> =>
  apiRequest<TransportResponse>("/api/transport/featured");

// GET transport option by slug
export const getTransportBySlug = async (
  slug: string
): Promise<SingleTransportResponse> =>
  apiRequest<SingleTransportResponse>(
    `/api/transport/slug/${encodeURIComponent(slug)}`
  );

// GET transport option by ID
export const getTransportById = async (
  id: string
): Promise<SingleTransportResponse> =>
  apiRequest<SingleTransportResponse>(`/api/transport/${id}`);

// CREATE transport option
export const createTransport = async (
  transport: Partial<TransportOption>
): Promise<SingleTransportResponse> =>
  apiRequest<SingleTransportResponse>("/api/transport", {
    method: "POST",
    body: JSON.stringify(transport),
  });

// UPDATE transport option
export const updateTransport = async (
  id: string,
  transport: Partial<TransportOption>
): Promise<SingleTransportResponse> =>
  apiRequest<SingleTransportResponse>(`/api/transport/${id}`, {
    method: "PUT",
    body: JSON.stringify(transport),
  });

// DELETE transport option
export const deleteTransport = async (
  id: string
): Promise<DeleteTransportResponse> =>
  apiRequest<DeleteTransportResponse>(`/api/transport/${id}`, {
    method: "DELETE",
  });
