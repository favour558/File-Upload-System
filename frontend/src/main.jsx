import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
 import { BrowserRouter } from 'react-router-dom'
 import { UserProvider } from './context/UserContext.jsx'
 import { FileProvider } from './context/FileContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
     <FileProvider>
     <UserProvider>
    <App />
    </UserProvider>
    </FileProvider>
    </BrowserRouter>
  </StrictMode>,
)
