import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Bootstrap va importato prima, altrimenti sovrascrive gli stili del progetto
import 'bootstrap/dist/css/bootstrap.css';
import * as bootstrap from 'bootstrap';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)
