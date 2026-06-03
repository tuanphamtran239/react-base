import axios from "axios";

axios.interceptors.response.use((response) => {
  return response.data;
})

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});
