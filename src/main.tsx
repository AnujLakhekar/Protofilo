import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AnimateUIProvider } from '@animate-ui/react/provider';

createRoot(document.getElementById('root')!).render(
  <AnimateUIProvider  tempo={1.2}>
    <App />
  </AnimateUIProvider>,
)
