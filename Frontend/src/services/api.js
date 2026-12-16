
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const url = config.url || "";
    const method = config.method?.toLowerCase();

    let accessToken = null;

    // Customer requests
    if (url.startsWith("customer/")) {
      accessToken = localStorage.getItem("customerAccess");
    }

    // Login requests
    else if (
      url.startsWith("token/") ||
      url.startsWith("customer/token/")
    ) {
      accessToken = null;
    }

    // Public property GET requests
    else if (
      url.startsWith("properties/") &&
      method === "get"
    ) {
      accessToken = null;
    }

    // Admin requests
    else {
      accessToken = localStorage.getItem("adminAccess");
    }

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


// Response Interceptor: Automatic Token Refresh

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error);
    } else {
      request.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.startsWith("customer/") ||
      originalRequest.url?.startsWith("token/") ||
      originalRequest.url?.startsWith("customer/token/")
    ) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem("adminRefresh");

    if (!refreshToken) {
      localStorage.removeItem("adminAccess");
      localStorage.removeItem("adminRefresh");

      window.dispatchEvent(new Event("admin:session-expired"));

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Wait if another request is already refreshing
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((newToken) => {
          originalRequest.headers.Authorization =
            `Bearer ${newToken}`;

          return api(originalRequest);
        });
    }

    isRefreshing = true;

    try {
      // Request a new access token
      const response = await axios.post(
        `${api.defaults.baseURL}token/refresh/`,
        {
          refresh: refreshToken,
        }
      );

      const newAccessToken = response.data.access;

      localStorage.setItem("adminAccess", newAccessToken);

      processQueue(null, newAccessToken);

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);

      localStorage.removeItem("adminAccess");
      localStorage.removeItem("adminRefresh");

      window.dispatchEvent(new Event("admin:session-expired"));

      return Promise.reject(refreshError);

    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
