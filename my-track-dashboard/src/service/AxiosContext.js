import axios from "axios";

// baseURL comes from env (VITE_API_URL); withCredentials so the backend's
// httpOnly auth cookies are sent on every request.
const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true,
});

// On a 401, try the refresh-token endpoint once, then replay the original
// request. If refresh fails, clear the client session and bounce to /login.
let isRefreshing = false;
let queued = [];

const flushQueue = (error) => {
  queued.forEach(({ resolve, reject, config }) =>
    error ? reject(error) : resolve(http(config))
  );
  queued = [];
};

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const original = error.config;
    const status = error.response && error.response.status;
    const url = original && original.url;

    const isAuthCall =
      url && (url.includes("/user/login") || url.includes("/user/refreshtoken"));

    if (status === 401 && original && !original._retry && !isAuthCall) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queued.push({ resolve, reject, config: original });
        });
      }
      original._retry = true;
      isRefreshing = true;

      return http
        .post("/user/refreshtoken")
        .then(() => {
          flushQueue(null);
          return http(original);
        })
        .catch((refreshErr) => {
          flushQueue(refreshErr);
          localStorage.removeItem("user");
          if (window.location.pathname !== "/login") {
            window.location = "/login";
          }
          return Promise.reject(refreshErr);
        })
        .finally(() => {
          isRefreshing = false;
        });
    }

    return Promise.reject(error);
  }
);

export default http;
