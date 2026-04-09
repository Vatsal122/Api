import axios from "axios";

const API = axios.create({
  baseURL: "https://api.odnix.org/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  (config) => {

    const token = localStorage.getItem("odnix_token");

    if (token && config.headers) {

      config.headers.set(
        "Authorization",
        `Token ${token}`
      );

    }

    return config;
  },

  (error) => Promise.reject(error)
);

export default API;