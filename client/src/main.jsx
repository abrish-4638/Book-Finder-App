import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider } from './context/AuthContext';
import { BooksProvider } from './context/BooksContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <FavoritesProvider>
        <BooksProvider>
          <App />
        </BooksProvider>
      </FavoritesProvider>
    </AuthProvider>
  </React.StrictMode>
);

