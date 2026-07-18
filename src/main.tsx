// Define a safe setter and getter for fetch to prevent read-only property assignment errors
try {
  let _fetch = window.fetch;
  const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
  if (!descriptor || descriptor.writable || descriptor.set) {
    // Already writable or has a setter, no action needed
  } else {
    Object.defineProperty(window, 'fetch', {
      get: () => _fetch,
      set: (v) => { _fetch = v; },
      configurable: true,
      enumerable: true
    });
  }
} catch (e) {
  console.warn("Could not patch window.fetch:", e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
