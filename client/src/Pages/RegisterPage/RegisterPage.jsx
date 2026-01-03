import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext"; // Assuming you have an AuthContext

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { user } = useAuth(); // Monitor the user state

  /**
   * PROTECTION LOGIC: 
   * If a user session is active, or if the user logs out elsewhere, 
   * we reset the local state and redirect to prevent unauthorized access.
   */
  useEffect(() => {
    // If you want to block logged-in users from registering:
    const token = localStorage.getItem('token');
    
    // If no token exists (User is logged out), we reset the form 
    // and can redirect them to Home if they try to access a protected area.
    // NOTE: In this specific case, if they are logged OUT, they SHOULD be here.
    // If you mean they should be redirected IF THEY ARE LOGGED IN:
    if (token || user) {
      setFormData({ username: '', email: '', password: '' });
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:7000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful! Please login.");
        navigate('/login');
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Cannot connect to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create User Account</h2>
        
        {error && <div style={styles.errorBox}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <input 
              name="username"
              type="text" 
              placeholder="Username"
              value={formData.username} 
              onChange={handleChange} 
              style={styles.input}
              required 
            />
          </div>

          <div style={styles.inputGroup}>
            <input 
              name="email"
              type="email" 
              placeholder="Email"
              value={formData.email} 
              onChange={handleChange} 
              style={styles.input}
              required 
            />
          </div>

          <div style={styles.inputGroup}>
            <input 
              name="password"
              type="password" 
              placeholder="Password"
              value={formData.password} 
              onChange={handleChange} 
              style={styles.input}
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            style={{...styles.button, backgroundColor: loading ? '#ccc' : '#11CCF4'}}
          >
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', marginTop: '30px', alignItems: 'center', minHeight: '80vh' },
  card: { width: '100%', maxWidth: '350px', padding: '40px', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', backgroundColor: '#fff', textAlign: 'center' },
  title: { marginBottom: '30px', color: '#333', fontSize: '24px', fontWeight: 'bold' },
  inputGroup: { marginBottom: '20px' },
  input: { width: '100%', padding: '12px 15px', borderRadius: '8px', border: '1px solid #eee', backgroundColor: '#f9f9f9', boxSizing: 'border-box', fontSize: '14px', outline: 'none' },
  button: { width: '100%', padding: '12px', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', marginTop: '10px' },
  errorBox: { padding: '10px', backgroundColor: '#fff1f0', color: '#f5222d', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', border: '1px solid #ffa39e' },
  footer: { marginTop: '25px', color: '#888', fontSize: '14px' },
  link: { color: '#11CCF4', textDecoration: 'none', fontWeight: 'bold' }
};

export default RegisterPage;