import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  const isConstrainedNetwork =
    Boolean(conn?.saveData) || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g';

  if (!isConstrainedNetwork) {
    const loadDisplayFont = () => {
      if (document.querySelector('link[data-gvx-font="bricolage"]')) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.dataset.gvxFont = 'bricolage';
      link.href =
        'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&display=swap';
      document.head.appendChild(link);
    };
    if (document.readyState === 'complete') {
      window.setTimeout(loadDisplayFont, 0);
    } else {
      window.addEventListener('load', loadDisplayFont, { once: true });
    }
  }
}
