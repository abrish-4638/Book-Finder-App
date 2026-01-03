import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BooksContext } from '../../context/BooksContext';

const HomePage = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const { search } = useContext(BooksContext);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    await search(query, genre);
    navigate('/results');
  };

  return (
    <div style={styles.heroSection}>
      <div style={styles.overlay}></div>

      <div style={styles.contentWrapper}>
        <header style={styles.header}>
          <h1 style={styles.mainTitle}>Explore a World of 📚<span style={styles.accent}>Books</span></h1>
          <p style={styles.subTitle}>Discover thousands of books from our local library in just one click.</p>
        </header>

        <form onSubmit={handleSearch} style={styles.searchContainer}>
          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="Search by title, author, or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={styles.input}
            />
            
            <div style={styles.divider}></div>

            <select 
              value={genre} 
              onChange={(e) => setGenre(e.target.value)}
              style={styles.select}
            >
              <option value="">All Genres</option>
              <option value="Fiction">Fiction</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Philosopy">Philosophy</option>
            </select>

            <button type="submit" style={styles.searchBtn}>
              <span>Search</span>
              <span>🔍</span>
            </button>
          </div>
        </form>

        <div style={styles.quickTags}>
          <span style={styles.tagLabel}>Popular:</span>
          {['Science', 'Fiction', 'Fantasy', 'Philosophy', 'History'].map(tag => (
            <button key={tag} onClick={() => setGenre(tag)} style={styles.tag}>
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* UPDATED FLOATING FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={styles.footerLeft}>
            &copy; {new Date().getFullYear()} <span style={{color: '#fff'}}>BookFinder |</span>
          </p>
          <p style={styles.footerRight}>
           | Designed by : <span style={styles.designerName}>Abraham Derbew</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  heroSection: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    overflow: 'hidden',
    padding: '10px', // Global safety padding
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%)',
    zIndex: 1,
  },
  contentWrapper: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: '940px',
    textAlign: 'center',
    padding: '40px 20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  header: { marginBottom: '40px' },
  mainTitle: {
    fontSize: 'clamp(2rem, 8vw, 3.5rem)',
    fontWeight: '800',
    color: '#2d3436',
    marginBottom: '15px',
    letterSpacing: '-1px',
  },
  accent: {
    color: '#11CCF4',
    background: 'linear-gradient(to right, #11CCF4, #007bff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subTitle: {
    fontSize: '1.1rem',
    color: '#636e72',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  searchContainer: { width: '100%', display: 'flex', justifyContent: 'center' },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#fff',
    padding: '10px',
    borderRadius: '16px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
    border: '1px solid rgba(0,0,0,0.05)',
  },
  input: {
    flex: 3,
    padding: '12px 20px',
    border: 'none',
    outline: 'none',
    fontSize: '16px',
    backgroundColor: 'transparent',
  },
  divider: { width: '1px', height: '24px', backgroundColor: '#eee', margin: '0 10px' },
  select: {
    flex: 1,
    padding: '12px',
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    fontSize: '15px',
    color: '#2d3436',
    cursor: 'pointer',
  },
  searchBtn: {
    padding: '12px 28px',
    backgroundColor: '#11CCF4',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  quickTags: {
    marginTop: '25px',
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  tagLabel: { fontSize: '14px', color: '#b2bec3', fontWeight: '600', alignSelf: 'center' },
  tag: {
    padding: '8px 18px',
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,0.05)',
    backgroundColor: '#fff',
    color: '#2d3436',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  // FOOTER STYLE UPDATED
  footer: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    padding: '12px 0',
    backgroundColor: '#11CCF4',
    // Matches the NavBar logic
    marginBottom: '10px', 
    borderRadius: '5px',
  },
  footerContent: {
    maxWidth: '350px',
    margin: '0 auto',
    padding: '0 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLeft: { fontSize: '0.85rem', color: '#ffffff', margin: 0 },
  footerRight: { fontSize: '0.85rem', color: '#ffffff', margin: 0 },
  designerName: { color: '#ffffff', fontWeight: '600' }
};

export default HomePage;