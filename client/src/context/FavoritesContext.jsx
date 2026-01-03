import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { AuthContext } from './AuthContext';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { user } = useContext(AuthContext);

  // HIGH QUALITY FIX: Reset Favorites on Refresh
  useEffect(() => {
    // Force a fresh start by clearing favorites state and local cache
    setFavorites([]);
    localStorage.removeItem("favorites"); // In case you were caching them
    console.log("Fresh Start: Favorites list cleared on refresh.");
  }, []);

  const getToken = () => user?.token || localStorage.getItem("token");

  const loadFavorites = useCallback(async (token) => {
    const activeToken = token || getToken();
    if (!activeToken) return;
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:7000/api/books/favorites', {
        headers: { 'Authorization': `Bearer ${activeToken}` }
      });
      const data = await response.json();
      setFavorites(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  }, [user]);

  const addToFavorites = async (book) => {
    const token = getToken();
    if (!token) {
      alert("Please login to add favorites");
      return;
    }

    try {
      const response = await fetch('http://localhost:7000/api/books/favorites', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          bookId: parseInt(book.id) 
        })
      });

      if (response.ok) {
        const result = await response.json();
        setFavorites(prev => [...prev, result.favorite]);
        alert("Added to favorites!");
        // Note: The redirection to /register should happen in the BookCard component calling this.
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Failed to add favorite");
      }
    } catch (err) {
      console.error("Add Favorite Error:", err);
      alert("Server error while adding favorite");
    }
  };

  const removeFromFavs = async (id) => {
    const token = getToken();
    try {
      const response = await fetch(`http://localhost:7000/api/books/favorites/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        setFavorites(prev => prev.filter(fav => (fav.id || fav.favTableId) !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      loading, 
      error, 
      loadFavorites, 
      addToFavorites, 
      removeFromFavs 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};