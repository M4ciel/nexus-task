const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

type RequestConfig = RequestInit & {
  body?: any;
};

async function http<T>(
  endpoint: string,
  { body, ...customConfig }: RequestConfig = {}
): Promise<T> {
  const headers = { "Content-Type": "application/json" };

  const config: RequestInit = {
    ...customConfig,
    headers: {
      ...headers,
      ...customConfig.headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const response = await fetch(`${BASE_URL}${cleanEndpoint}`, config);

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || "Something went wrong");
  }

  try {
    return await response.json();
  } catch {
    return null as T;
  }
}

export const api = {
  get: <T>(endpoint: string, config?: RequestConfig) =>
    http<T>(endpoint, { ...config, method: "GET" }),

  post: <T>(endpoint: string, body: any, config?: RequestConfig) =>
    http<T>(endpoint, { ...config, method: "POST", body }),

  put: <T>(endpoint: string, body: any, config?: RequestConfig) =>
    http<T>(endpoint, { ...config, method: "PUT", body }),

  patch: <T>(endpoint: string, body: any, config?: RequestConfig) =>
    http<T>(endpoint, { ...config, method: "PATCH", body }),

  delete: <T>(endpoint: string, config?: RequestConfig) =>
    http<T>(endpoint, { ...config, method: "DELETE" }),
};
