import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Grab the element with the id root, inside it:
// Mount the App component 
// (and use strict mode - a good way to catch bugs during development)
createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
