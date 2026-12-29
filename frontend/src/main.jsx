import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './assets/AppContexts.jsx'
import './css/terminal.css'
createRoot(document.getElementById('root')).render(
    
    <BrowserRouter><AppProvider><App /></AppProvider></BrowserRouter>
)
