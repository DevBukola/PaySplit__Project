import axios from "axios";

const api = axios.create({
  baseURL: `https://paysplit-be-dev-14573850302.europe-west1.run.app/api/v1`,
});

// This runs before every request.
api.interceptors.request.use((config) => {
  //This gets the token saved in the browser.
  const token = localStorage.getItem("accessToken");

  // This attach it to the request if it exists.
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
