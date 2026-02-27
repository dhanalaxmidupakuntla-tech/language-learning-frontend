import axios from "axios";

const api = axios.create({
  baseURL: "https://language-learning-backend-o8jf.onrender.com/api",
});

// 🔥 Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;