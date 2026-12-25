import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import Loader from './components/Loader/Loader.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Loader>
      <App />
    </Loader>
  </StrictMode>,
)
