import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { WishlistProvider } from './context/WishlistContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>
);
