import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { useAuthStore } from './store/authStore.ts';
import './global.css';

useAuthStore.getState().restoreSession();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Не найден корневой элемент приложения');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
