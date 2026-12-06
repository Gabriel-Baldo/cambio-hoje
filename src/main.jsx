import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { ConversorProvider } from './context/ConversorContext.jsx';
import './styles/style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ConversorProvider>
        <App />
      </ConversorProvider>
    </HashRouter>
  </StrictMode>,
);
