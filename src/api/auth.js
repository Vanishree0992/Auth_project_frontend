import axios from "axios";

const instance = axios.create({
  baseURL: "https://auth-project-backend-fhlq.onrender.com/api/", // Django backend
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
