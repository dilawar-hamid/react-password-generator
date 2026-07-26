import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import Btn from './App.jsx';
import App from './App.jsx'
import Btnn from './form.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Btn />
  </StrictMode>,
)
