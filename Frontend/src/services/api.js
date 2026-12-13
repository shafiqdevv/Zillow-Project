
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use(
  (config) => {
    const url = config.url || "";

    let accessToken = null;

    if (url.startsWith("customer/")) {
      accessToken = localStorage.getItem("customerAccess");
    } else if (
      url.startsWith("token/") ||
      url.startsWith("properties/") ||
      url.startsWith("tags/") ||
      url.startsWith("likes/")
    ) {
      accessToken = null;
    } else {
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

export default api;
