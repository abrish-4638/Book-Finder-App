import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BooksContext } from '../../context/BooksContext';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const { searchBooks } = useContext(BooksContext); // Use the function from Context
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    
    // Don't search if both fields are empty
    if (!query.trim() && !genre) return; 

    // Call the context function which fetches from MySQL
    await searchBooks(query, genre); 
    
    // Redirect to show the filtered MySQL results
    navigate('/results'); 
  };

  return (
    <form onSubmit={handleSearch} className="search-bar-container" style={styles.form}>
      <input 
        type="text" 
        placeholder="Search title or author..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)} style={styles.select}>
        <option value="">All Genres</option>
        <option value="Classic">Classic</option>
        <option value="Fiction">Fiction</option>
        <option value="Dystopian">Dystopian</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Romance">Romance</option>
        <option value="Programming">Programming</option>
      </select>

      <button type="submit" style={styles.button}>Search MySQL</button>
    </form>
  );
};

const styles = {
  form: { display: 'flex', gap: '10px', justifyContent: 'center', margin: '20px 0' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', width: '250px' },
  select: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' },
  button: { padding: '10px 20px', backgroundColor: '#11CCF4', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }
};