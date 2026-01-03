import api from "./axios";

export const getFavorites = () =>
  api.get("/favorites");

export const addFavorite = (bookId) =>
  api.post("/favorites", { bookId });

export const removeFavorite = (id) =>
  api.delete(`/favorites/${id}`);