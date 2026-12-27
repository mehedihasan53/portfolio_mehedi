import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import SmoothScroll from './components/layout/SmoothScroll.jsx';
import './styles/globals.css';
import './styles/engineered.css';
import './styles/editorial.css';
import './styles/release.css';
import './styles/forms.css';
import './styles/refinements.css';
import './styles/closing.css';
import './styles/navbar.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SmoothScroll>
      <App />
    </SmoothScroll>
  </React.StrictMode>,
);
