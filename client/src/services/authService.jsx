import api from "./axios";

export const register = (data) =>
  api.post("/users", data);

export const login = (data) =>
  api.post("/auth/login", data); // if you add login later