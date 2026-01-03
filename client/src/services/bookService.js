import api from "./axios";

export const searchBooks = async (query, filterType) => {
  // Construct URL like: /api/books/search?q=Gatsby&filter=author
  const response = await fetch(`${API_URL}/books/search?q=${query}&filter=${filterType}`);
  if (!response.ok) throw new Error("Search failed");
  return response.json();
};

export const getBookById = (id) =>
  api.get(`/books/${id}`);