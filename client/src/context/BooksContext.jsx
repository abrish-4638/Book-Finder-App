import React, { createContext, useState, useCallback } from 'react';

export const BooksContext = createContext();

export const BooksProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to get local reviews from storage
  const getLocalReviews = () => {
    const saved = localStorage.getItem('book_reviews');
    return saved ? JSON.parse(saved) : {};
  };

  const search = useCallback(async (query = "", genre = "") => {
    setLoading(true);
    setError(null); 

    try {
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (genre) params.append('genre', genre);

      const response = await fetch(`http://localhost:7000/api/books/search?${params.toString()}`);
      
      if (!response.ok) throw new Error(`Server responded with status: ${response.status}`);

      const data = await response.json();
      const localReviewsData = getLocalReviews();
      
      const sanitizedData = Array.isArray(data) ? data.map(book => {
        const bId = book.id || book._id;
        // Merge server reviews with local reviews
        const allReviews = [...(book.reviews || []), ...(localReviewsData[bId] || [])];
        
        // Calculate rating based on merged data
        const avg = allReviews.length > 0 
          ? parseFloat((allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length).toFixed(1))
          : 0;

        return {
          ...book,
          reviews: allReviews,
          averageRating: avg
        };
      }) : [];

      setBooks(sanitizedData);
      
    } catch (err) {
      console.error("Search Error:", err);
      setError("Failed to fetch books. Check if the backend is on port 7000.");
    } finally {
      setLoading(false);
    }
  }, []);

  const addReview = useCallback((bookId, newReview) => {
    // 1. Update Local Storage Persistence
    const localReviewsData = getLocalReviews();
    if (!localReviewsData[bookId]) localReviewsData[bookId] = [];
    localReviewsData[bookId].push(newReview);
    localStorage.setItem('book_reviews', JSON.stringify(localReviewsData));

    // 2. Update React State immediately for UI feedback
    setBooks(prevBooks => prevBooks.map(book => {
      const bId = book.id || book._id;
      if (bId === bookId) {
        const updatedReviews = [...(book.reviews || []), newReview];
        const newAverage = parseFloat(
          (updatedReviews.reduce((sum, rev) => sum + rev.rating, 0) / updatedReviews.length).toFixed(1)
        );

        return { 
          ...book, 
          reviews: updatedReviews, 
          averageRating: newAverage 
        };
      }
      return book;
    }));
  }, []);

  return (
    <BooksContext.Provider value={{ books, loading, error, search, setBooks, addReview }}>
      {children}
    </BooksContext.Provider>
  );
};