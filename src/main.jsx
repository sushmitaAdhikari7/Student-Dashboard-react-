
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'

// 1. Import BrowserRouter
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// npm install react-router-dom for the react route
createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <BrowserRouter>
            <App />
    </BrowserRouter>

  </React.StrictMode>,

)