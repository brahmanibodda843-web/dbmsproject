import axios from "axios";

// FASTAPI GATEWAY (for auth)
export const authAPI = axios.create({
  baseURL: "http://localhost:8000",
});

// SPRING BOOT BACKEND
export const backendAPI = axios.create({
  baseURL: "http://localhost:9001",
});