
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach login token to protected API requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("learnshare_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;


// A protected API request can invalidate a previously cached session.
// Clear it centrally so the router sends the user back to the login page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("learnshare_token");
      localStorage.removeItem("learnshare_user");
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("learnshare:unauthorized"));
      }
    }
    return Promise.reject(error);
  }
);
