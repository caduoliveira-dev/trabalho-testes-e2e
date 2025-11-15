import { env } from "../config/env";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSuccessResponse {
  message: string;
  user: AuthUser;
}

const baseUrl = env.apiBaseUrl;

const handleResponse = async <T>(response: Response): Promise<T> => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      (data &&
        typeof data === "object" &&
        "message" in data &&
        String(data.message)) ||
      "Erro ao comunicar com a API.";
    throw new Error(message);
  }

  return data as T;
};

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  return handleResponse<T>(response);
};

export const authApi = {
  register: (payload: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthSuccessResponse> =>
    request<AuthSuccessResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (payload: {
    email: string;
    password: string;
  }): Promise<AuthSuccessResponse> =>
    request<AuthSuccessResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
