
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  admin: Admin;
}

interface ProfileResponse {
  success: boolean;
  admin: Admin;
}

interface LogoutResponse {
  success: boolean;
  message: string;
}

// Admin login
export const loginAdmin = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Admin login failed.");
  }

  return data;
};

// Get logged-in admin profile
export const getAdminProfile = async (): Promise<ProfileResponse> => {
  const response = await fetch(`${API_URL}/api/admin/profile`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch admin profile.");
  }

  return data;
};

// Admin logout
export const logoutAdmin = async (): Promise<LogoutResponse> => {
  const response = await fetch(`${API_URL}/api/admin/logout`, {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Admin logout failed.");
  }

  return data;
};
