import React, { useContext, useEffect, useMemo } from 'react';
import { BooksContext } from '../../context/BooksContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { BookCard } from '../../components/BookCard/BookCard';
import { Link } from 'react-router-dom';

const SearchResultsPage = () => {
  const { books, loading, error } = useContext(BooksContext);
  const { favorites, addToFavorites } = useContext(FavoritesContext);

  const availableBooks = useMemo(() => {
    if (!books) return [];
    const favoritedIds = new Set(favorites.map(fav => Number(fav.bookId)));
    return books.filter(book => !favoritedIds.has(Number(book.id)));
  }, [books, favorites]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      // 1. Check if there are still books left to add
      if (availableBooks.length > 0) {
        
        // 2. CHECK FOR REFRESH: Use the Performance API
        const perfEntries = window.performance.getEntriesByType('navigation');
        const isReload = perfEntries.length > 0 && perfEntries[0].type === 'reload';

        // 3. ONLY trigger the pop-up if it's NOT a reload
        if (!isReload) {
          e.preventDefault();
          e.returnValue = ''; // Triggers the browser "Changes may not be saved" pop-up
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [availableBooks]);

  // ... rest of your component (Loading/Error/Return) remains the same ...

  if (loading) return (
    <div style={styles.center}>
      <div className="spinner" style={styles.loader}></div>
      <h3 style={styles.loadingText}>Searching our library...</h3>
    </div>
  );
  
  if (error) return (
    <div style={styles.center}>
      <div style={styles.errorCard}>
        <h3 style={{ color: '#d9534f' }}>Oops! Something went wrong</h3>
        <p>{error}</p>
        <Link to="/" style={styles.backButton}>Try Again</Link>
      </div>
    </div>
  );

  return (
    <div className="content" style={styles.pageContainer}>
      <div style={styles.innerWrapper}>
        <div style={styles.headerRow}>
           <h2 style={styles.pageTitle}>Search Results</h2>
           <span style={styles.countBadge}>{availableBooks.length} Books Available</span>
        </div>
        
        {availableBooks.length > 0 ? (
          <div style={styles.flexContainer}>
            {availableBooks.map((book) => (
              <div key={book.id} style={styles.cardWrapper}>
                <BookCard 
                  book={book} 
                  actionLabel="Add to Favorites" 
                  onAction={(e) => {
                    if (e && e.preventDefault) e.preventDefault();
                    addToFavorites(book);
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.emptyContainer}>
            <div style={styles.iconCircle}>
                {books && books.length > 0 ? "✅" : "📚"}
            </div>
            <h3 style={styles.emptyTitle}>
                {books && books.length > 0 ? "All Books Added!" : "No Books Found"}
            </h3>
            <p style={styles.emptyText}>
              {books && books.length > 0 
                ? "You've added all search results to your favorites." 
                : "We couldn't find any matches. Try different keywords."}
            </p>
            <Link to={books && books.length > 0 ? "/favorites" : "/"} style={styles.backButton}>
                {books && books.length > 0 ? "View My Favorites →" : "← Back to Search"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

// ... keep your existing styles ...
const styles = {
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '15px' },
  countBadge: { backgroundColor: '#eef2f3', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', color: '#666', fontWeight: '600' },
  pageContainer: { marginTop: '80px', padding: '10px 20px', minHeight: '80vh', backgroundColor: '#f9f9fb' },
  innerWrapper: { maxWidth: '1400px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '5px', padding: '40px 20px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', overflowX: 'hidden' },
  pageTitle: { textAlign: 'center', fontSize: '2.2rem', color: '#2d3436', fontWeight: '800', margin: 0 },
  flexContainer: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', width: '100%' },
  cardWrapper: { flex: '0 1 auto', display: 'flex', justifyContent: 'center' },
  center: { padding: '150px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  errorCard: { backgroundColor: '#fff', padding: '30px', borderRadius: '5px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
  emptyContainer: { textAlign: 'center', padding: '60px 20px', backgroundColor: '#f8f9fa', borderRadius: '5px', maxWidth: '600px', margin: '40px auto' },
  iconCircle: { fontSize: '50px', backgroundColor: '#eef2f3', width: '100px', height: '100px', lineHeight: '100px', borderRadius: '50%', margin: '0 auto 20px' },
  emptyTitle: { fontSize: '1.5rem', color: '#2c3e50', marginBottom: '10px' },
  emptyText: { color: '#7f8c8d', marginBottom: '30px', lineHeight: '1.6' },
  backButton: { display: 'inline-block', padding: '12px 28px', backgroundColor: '#11CCF4', color: '#fff', borderRadius: '5px', textDecoration: 'none', fontWeight: '600' },
  loader: { border: '4px solid #f3f3f3', borderTop: '4px solid #11CCF4', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 20px' },
  loadingText: { color: '#555', fontWeight: '500' }
};

export default SearchResultsPage;