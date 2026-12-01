import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/style.css';
import App from './App';
import { store } from './store/store';

createRoot(document.getElementById('root')!).render(
  <StrictMode><Provider store={store}><App /></Provider></StrictMode>,
);

if (import.meta.env.MODE === 'pages' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(console.error);
  });
}
