import './app.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from './Pages/HomePages/HomePage';
import SearchResultsPage from './Pages/SearchResultsPage/SearchResultsPage';
import FavoritesPage from './Pages/FavoritesPage/FavoritesPage';
import LoginPage from './Pages/LoginPage/LoginPage'; 
import RegisterPage from './Pages/RegisterPage/RegisterPage'; 
import NavBar from './components/NavBar/NavBar';
import { AuthProvider } from './context/AuthContext';
import { BooksProvider } from './context/BooksContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AddBookPage from './Pages/AddBookPage/AddBookPage';

function App() {
  return (
    <AuthProvider>
      <BooksProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <NavBar />
            
            <main className="main-content">
              <Routes>
                {/* 1. Default Route: Restored to HomePage */}
                <Route path="/" element={<HomePage />} />
                
                {/* 2. Main Functionality */}
                <Route path="/home" element={<HomePage />} />
                <Route path="/results" element={<SearchResultsPage />} />
                
                {/* 3. Authentication Routes */}
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
                
                {/* 4. Protected Views */}
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/add-book" element={<AddBookPage />} />

                {/* 5. Catch-all: Redirect unknown paths to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </BrowserRouter>
        </FavoritesProvider>
      </BooksProvider>
    </AuthProvider>
  );
}

export default App;