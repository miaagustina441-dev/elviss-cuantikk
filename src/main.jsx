import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ← Impor ini
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter> {/* ← Bungkus dengan BrowserRouter */}
    <App />
  </BrowserRouter>
);