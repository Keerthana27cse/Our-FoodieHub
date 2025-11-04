import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // ✅ matches your Express server
});

export default api;
