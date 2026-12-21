import axios, { type InternalAxiosRequestConfig } from "axios";
import { apiConfig } from "./config";
import { toAppError } from "./errors";

export const apiClient = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: apiConfig.headers,
  timeout: apiConfig.timeout,
  withCredentials: true,
});

declare module "axios" {
  interface InternalAxiosRequestConfig {
    _retry?: boolean;
    skipAuthRefresh?: boolean;
  }
}
const refreshClient = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: apiConfig.headers,
  timeout: apiConfig.timeout,
  withCredentials: true,
});
let refreshing = false;
let waiters: Array<{ resolve: () => void; reject: (error: unknown) => void }> =
  [];
let authFailureHandler: (() => void) | undefined;
export function registerAuthFailureHandler(handler: () => void) {
  authFailureHandler = handler;
}
function settle(error?: unknown) {
  const current = waiters;
  waiters = [];
  current.forEach(({ resolve, reject }) => (error ? reject(error) : resolve()));
}

apiClient.interceptors.response.use(
  (response) => response,
  async (reason: unknown) => {
    if (!axios.isAxiosError(reason)) return Promise.reject(toAppError(reason));
    const config = reason.config as InternalAxiosRequestConfig | undefined;
    if (
      reason.response?.status !== 401 ||
      !config ||
      config._retry ||
      config.skipAuthRefresh ||
      config.url?.endsWith("/auth/refresh")
    )
      return Promise.reject(toAppError(reason));
    config._retry = true;
    if (refreshing) {
      await new Promise<void>((resolve, reject) =>
        waiters.push({ resolve, reject }),
      );
      return apiClient.request(config);
    }
    refreshing = true;
    try {
      await refreshClient.post("/auth/refresh");
      settle();
      return apiClient.request(config);
    } catch (refreshReason) {
      const error = toAppError(refreshReason);
      settle(error);
      authFailureHandler?.();
      return Promise.reject(error);
    } finally {
      refreshing = false;
    }
  },
);
