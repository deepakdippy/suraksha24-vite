import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const loader = document.getElementById('loader');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App onMount={() => { if (loader) loader.style.display = 'none'; }} />
  </React.StrictMode>
);
