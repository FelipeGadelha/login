const BACKEND_URL = "http://localhost:8080";

export interface UserData {
  id: number;
  name: string;
  email: string;
  avatarUrl: string | null;
  role: string;
  provider: string;
}

export interface AuthResponse {
  token: string;
  user: UserData;
}

export interface ErrorResponse {
  error: string;
  message: string;
  status: number;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const url = `${BACKEND_URL}${endpoint}`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData: ErrorResponse = await response.json().catch(() => ({
      error: "Error",
      message: "Erro de conexão com o servidor",
      status: response.status,
    }));
    throw new Error(errorData.message);
  }

  return response.json();
}

export const api = {
  login: (email: string, password: string) =>
    apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (name: string, email: string, password: string) =>
    apiRequest<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  getMe: (token: string) =>
    apiRequest<UserData>("/api/auth/me", {}, token),

  updateProfile: (token: string, name: string, avatarUrl?: string) =>
    apiRequest<UserData>(
      "/api/auth/profile",
      {
        method: "PUT",
        body: JSON.stringify({ name, avatarUrl }),
      },
      token
    ),

  changePassword: (token: string, currentPassword: string, newPassword: string) =>
    apiRequest<{ message: string }>(
      "/api/auth/change-password",
      {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      },
      token
    ),

  forgotPassword: (email: string) =>
    apiRequest<{ message: string }>("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
};
