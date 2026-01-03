import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddBookPage = () => {
  const initialState = {
    title: '',
    author: '',
    genre: '',
    year: '', 
    coverImage: '', 
    description: ''
  };

  const [bookData, setBookData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:7000/api/books/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
      });

      if (response.ok) {
        alert("Book registered successfully!");
        
        // 1. Reset the form state
        setBookData(initialState); 

        // 2. FIXED REDIRECT: Changed from '/results' to '/login'
        navigate('/login'); 
      } else {
        alert("Failed to save book to database.");
      }
    } catch (err) {
      console.error("Connection error:", err);
      alert("Server connection failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: 'center' }}>Register a New Book</h2>
      <form onSubmit={handleSubmit}>
        <input 
          name="title" 
          placeholder="Book Title" 
          value={bookData.title} 
          onChange={handleChange} 
          style={styles.input} 
          required 
        />
        <input 
          name="author" 
          placeholder="Author" 
          value={bookData.author} 
          onChange={handleChange} 
          style={styles.input} 
          required 
        />
        
        <input 
          name="year" 
          type="number"
          placeholder="Publication Year (e.g. 2024)" 
          value={bookData.year} 
          onChange={handleChange} 
          style={styles.input} 
        />

        <input 
          name="genre" 
          placeholder="Genre" 
          value={bookData.genre} 
          onChange={handleChange} 
          style={styles.input} 
        />
        <input 
          name="coverImage" 
          placeholder="Cover Image URL" 
          value={bookData.coverImage} 
          onChange={handleChange} 
          style={styles.input} 
        />
        <textarea 
          name="description" 
          placeholder="Description" 
          value={bookData.description} 
          onChange={handleChange} 
          style={{...styles.input, height: '100px'}} 
        />
        <button type="submit" disabled={isSubmitting} style={styles.button}>
          {isSubmitting ? "Saving..." : "Save to Database"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: { maxWidth: '500px', margin: '80px auto', padding: '20px', marginTop:'120px', border: '1px solid #ddd', borderRadius: '8px' },
  input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  button: { width: '100%', padding: '12px', backgroundColor: '#11CCF4', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }
};

export default AddBookPage;