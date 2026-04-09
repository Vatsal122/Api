import axios from "axios";

const API = axios.create({
  baseURL: "https://api.odnix.org/api/",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("odnix_token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default API;