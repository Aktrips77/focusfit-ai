import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from "./context/AuthContext"
import './index.css'
import App from './App.jsx'
import { Toaster }
from "react-hot-toast"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <Toaster
  position="top-right"
/>
  <App />
</AuthProvider>
  </StrictMode>,
)
