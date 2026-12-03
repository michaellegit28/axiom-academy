import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

const ROUTER_FUTURE = { v7_startTransition: true, v7_relativeSplatPath: true } as const;

// HashRouter keeps routing working on GitHub Pages without server rewrites:
// links look like /axiom-academy/#/subjects.
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <HashRouter future={ROUTER_FUTURE}>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
