import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { LoadingProvider } from './provider/loading.tsx';
import {BrowserRouter, Route, Routes} from "react-router-dom"
import EditorWindow from './components/editor/EditorWindow.tsx';

createRoot(document.getElementById('root')!).render(

  <BrowserRouter>
    <AnimateUIProvider  tempo={1.2}>
      <LoadingProvider>
        <Routes>
          <Route path='/' element={<App />} />
          <Route path='/editor' element={<EditorWindow/>} />
        </Routes>
      </LoadingProvider>
    </AnimateUIProvider>,
  </BrowserRouter>
)
