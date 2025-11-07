import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ThemeContextProvider } from './hooks/useThemeContext.tsx'
import ShaderBackground from './components/ShaderBackground.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeContextProvider>
      <ShaderBackground />
      <App />
    </ThemeContextProvider>
  </StrictMode>,
)
