import React, { useEffect, useContext } from 'react';
import { FavoritesContext } from '../../context/FavoritesContext';
import { AuthContext } from '../../context/AuthContext';
import { BookCard } from '../../components/BookCard/BookCard';
import { useNavigate } from 'react-router-dom';

const FavoritesPage = () => {
  const { favorites, loading, error, loadFavorites, removeFromFavs } = useContext(FavoritesContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const activeToken = user?.token || localStorage.getItem("token");
    
    if (activeToken) {
      loadFavorites(activeToken);
    } else if (!loading) {
      navigate('/login');
    }
  }, [user, loadFavorites, navigate]);

  if (loading) return <div style={{ padding: '100px', textAlign: 'center' }}><h3>Loading your library...</h3></div>;
  
  if (error) return (
    <div style={{ padding: '100px', textAlign: 'center', color: 'red' }}>
      <h3>{error}</h3>
      <button 
        onClick={() => loadFavorites()} 
        style={{ padding: '10px 20px', cursor: 'pointer', marginTop: '10px' }}
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="content" style={{ marginTop: '80px', minHeight: '80vh' }}>
      <div className="favorites-container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '30px', textAlign: 'center' }}>My Favorite Books</h1>
        
        {favorites.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>You haven't saved any books yet.</p>
            <a href="/" style={{ color: '#11CCF4', fontWeight: 'bold', textDecoration: 'none' }}>Find some books!</a>
          </div>
        ) : (
          <div className="book-grid" style={styles.grid}>
            {favorites.map((fav) => {
              // 1. Extract the book object from the Favorite relation
              const bookData = fav.book || fav.Book || {};

              // 2. Prepare the object for BookCard
              const displayBook = {
                ...bookData,
                id: bookData.id, 
                coverImage: bookData.coverImage || bookData.image, 
                favTableId: fav.id,
                // Ensure reviews array is present for the review count logic
                reviews: bookData.reviews || bookData.Reviews || [] 
              };

              return (
                <BookCard 
                  key={fav.id} 
                  book={displayBook} 
                  actionLabel="Remove" 
                  onAction={() => removeFromFavs(fav.id)} 
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', 
    gap: '30px'
  }
};

export default FavoritesPage;