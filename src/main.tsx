import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '@/app/App';
import './index.css';

// Application entry point. Mounts the root <App /> which owns routing + layout.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
