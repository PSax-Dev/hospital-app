/*import axios from "axios"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/"
    }
    return Promise.reject(error)
  },
)

export default api*/



import axios from "axios";
import { setupMockHandlers } from "./mocks/mock-handlers";

// ------------------------------------
// AXIOS INSTANCE
// ------------------------------------

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ------------------------------------
// REQUEST INTERCEPTOR
// ------------------------------------

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ------------------------------------
// RESPONSE INTERCEPTOR
// ------------------------------------

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined"
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }

    return Promise.reject(error);
  },
);

// ------------------------------------
// MOCK MODE ACTIVATION
// ------------------------------------

const useMockApi =
  process.env.NEXT_PUBLIC_USE_MOCK_API === "true";

if (typeof window !== "undefined" && useMockApi) {
  setupMockHandlers(api);

  console.info(
    "[API] Mock mode enabled. Requests are using fictional demo data.",
  );
}

export default api;
