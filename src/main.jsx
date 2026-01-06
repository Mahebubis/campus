import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import apiService from './services/api.js'
import './index.css'

// Make apiService globally available
window.apiService = apiService;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
