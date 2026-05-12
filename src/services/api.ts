import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";

/**
 * Axios Base Instance
 */
const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

/**
 * Request Interceptor
 */
api.interceptors.request.use(
  (config) => {
    let token = null;

    try {
      const user = localStorage.getItem("user");
      if (user) {
        token = JSON.parse(user)?.token;
      }
    } catch {
      token = null;
    }

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

/**
 * Response Interceptor
 */
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  },
);

/**
 * Generic API Service
 */
export const apiService = {
  get: <T>(url: string, config?: AxiosRequestConfig) => api.get<T>(url, config),

  post: <T, D = unknown>(url: string, data: D, config?: AxiosRequestConfig) =>
    api.post<T>(url, data, config),

  put: <T, D = unknown>(url: string, data: D, config?: AxiosRequestConfig) =>
    api.put<T>(url, data, config),

  patch: <T, D = unknown>(url: string, data: D, config?: AxiosRequestConfig) =>
    api.patch<T>(url, data, config),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    api.delete<T>(url, config),
};

export default api;
