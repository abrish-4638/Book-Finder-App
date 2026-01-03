import React, { useContext, useState } from 'react';
import { FavoritesContext } from '../../context/FavoritesContext';
import { BooksContext } from '../../context/BooksContext'; 
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from 'react-router-dom';

export const BookCard = ({ book, onAction, actionLabel }) => {
  const { addToFavorites } = useContext(FavoritesContext);
  const { addReview } = useContext(BooksContext); 
  const { user } = useAuth(); 
  const navigate = useNavigate();

  const [showReviews, setShowReviews] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleButtonClick = async (e) => {
    // These stop the "Redirecting" effect from the browser side
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();

    if (!user) {
      alert("Please login to manage favorites");
      navigate('/login');
      return;
    }

    if (actionLabel === 'Remove' && onAction) {
      onAction(book.favTableId || book.id); 
    } else {
      // 1. PERFORM TASK: Add to Favorites
      await addToFavorites(book);
      
      // 2. FIXED: Removed navigate('/') so you stay on the SearchResultsPage
      console.log("Favorite added successfully.");
    }
  };

  const handleReviewSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!comment.trim()) return;

    const newReview = {
      username: user.username,
      rating: Number(userRating),
      comment: comment,
      date: new Date().toLocaleDateString()
    };

    // 1. PERFORM TASK: Post Review
    addReview(book.id, newReview);
    setComment("");
    
    // 2. FIXED: Removed navigate('/') and kept the alert
    alert("Thank you for your review!");
  };

  return (
    <div className="book-card" style={styles.card}>
      <div style={styles.ratingBadge}>
        ⭐ {book.averageRating || "0"}
      </div>

      <img 
        src={book.coverImage || 'https://via.placeholder.com/200x300?text=No+Cover'} 
        alt={book.title} 
        style={styles.image} 
      />
      
      <h3 style={styles.title}>{book.title}</h3>
      <p style={styles.author}><strong>{book.author}</strong></p>
      
      <p style={styles.description}>
        {book.description ? (book.description.substring(0, 60) + "...") : "No description available."}
      </p>

      {/* Favorites Action Button */}
      {(actionLabel === 'Remove' || user) ? (
        <button 
          type="button" // CRITICAL: Prevents any default form redirect
          onClick={handleButtonClick}
          style={{
            ...styles.button,
            backgroundColor: actionLabel === 'Remove' ? '#dc3545' : '#11CCF4',
          }}
        >
          {actionLabel || 'Add to Favorites'}
        </button>
      ) : (
        <button 
          type="button" 
          onClick={() => navigate('/login')} 
          style={styles.loginButton}
        >
          Login to Save
        </button>
      )}

      {/* Ratings/Reviews Toggle */}
      <button 
        type="button"
        onClick={() => setShowReviews(!showReviews)} 
        style={styles.reviewToggle}
      >
        {showReviews ? "Close Reviews" : `Reviews (${book.reviews?.length || 0})`}
      </button>

      {showReviews && (
        <div style={styles.reviewContainer}>
          <div style={styles.reviewList}>
            {book.reviews?.length > 0 ? (
              book.reviews.map((r, i) => (
                <div key={i} style={styles.reviewItem}>
                  <strong>{r.username}</strong>: {r.comment} <span>({r.rating}★)</span>
                </div>
              ))
            ) : <p style={{fontSize: '0.75rem'}}>No reviews yet.</p>}
          </div>

          {user && (
            <form onSubmit={handleReviewSubmit} style={styles.form}>
              <select 
                value={userRating} 
                onChange={(e) => setUserRating(e.target.value)}
                style={styles.select}
              >
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
              </select>
              <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a review..."
                style={styles.textarea}
              />
              <button type="submit" style={styles.postBtn}>Post</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

// ... styles remain the same ...
const styles = {
  card: {
    border: '1px solid #ddd', borderRadius: '5px', padding: '16px', width: '260px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column',
    backgroundColor: '#fff', margin: '10px', position: 'relative'
  },
  ratingBadge: {
    position: 'absolute', top: '10px', right: '10px', backgroundColor: 'rgba(255,255,255,0.9)',
    padding: '2px 8px', borderRadius: '5px', fontWeight: 'bold', fontSize: '0.8rem', zIndex: 2
  },
  image: { width: '100%', height: '220px', objectFit: 'cover', borderRadius: '5px' },
  title: { margin: '12px 0 4px', fontSize: '1rem', height: '2.4em', overflow: 'hidden', color: '#222' },
  author: { margin: '0', color: '#555', fontSize: '0.85rem' },
  description: { fontSize: '0.75rem', color: '#777', margin: '10px 0' },
  button: {
    padding: '8px', color: 'white', border: 'none',
    borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem'
  },
  loginButton: { 
    padding: '8px', borderRadius: '5px', cursor: 'pointer', 
    backgroundColor: '#11CCF4', border: '1px solid #ddd', fontSize: '0.9rem'
  },
  reviewToggle: {
    background: 'none', border: 'none', color: '#11CCF4', cursor: 'pointer',
    fontSize: '0.8rem', fontWeight: '600', marginTop: '10px', textDecoration: 'underline'
  },
  reviewContainer: {
    marginTop: '10px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '5px'
  },
  reviewList: { maxHeight: '80px', overflowY: 'auto', marginBottom: '10px' },
  reviewItem: { fontSize: '0.7rem', borderBottom: '1px solid #eee', padding: '4px 0' },
  form: { display: 'flex', flexDirection: 'column', gap: '5px' },
  textarea: { fontSize: '0.7rem', padding: '5px', borderRadius: '5px', border: '1px solid #ddd', resize: 'none' },
  select: { fontSize: '0.7rem', padding: '2px', borderRadius: '5px' },
  postBtn: { backgroundColor: '#2d3436', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '0.7rem', padding: '4px', cursor: 'pointer' }
};