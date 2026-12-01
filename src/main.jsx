import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Urutan CSS penting: library -> style dasar tema -> tema -> responsif -> demo -> gelap -> extras
import '@splidejs/splide/dist/css/splide.min.css';
import './assets/css/style.css';
import './assets/css/theme.css';
import './assets/css/responsive.css';
import './assets/css/demo.css';
import './assets/css/dark.css';
import './assets/css/extras.css';

import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
