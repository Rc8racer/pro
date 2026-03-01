// src/api/axiosInstance.js
import axios from "axios";
import { store } from "../redux/store"; // named export from store.js

const api = axios.create({
  baseURL: "http://localhost:8080/api", // adjust to your backend base
  // withCredentials: true, // enable if using cookies
});

// attach token to every request if present
api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token;
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
