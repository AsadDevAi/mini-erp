import axios from "axios";

const envBaseUrl = import.meta.env.VITE_API_URL as string;
const baseURL = envBaseUrl?.endsWith("/api") ? envBaseUrl : `${envBaseUrl}/api`;

const api = axios.create({
  baseURL,
  withCredentials: true,
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export default api;
