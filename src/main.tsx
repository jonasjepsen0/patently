import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App.tsx'
import { ThemeContextProvider } from './contexts/ThemeContext'
import { GameContextProvider } from './contexts/GameContext'
import { GlobalStyle } from './styled/Global.styled'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeContextProvider>
        <GameContextProvider>
          <GlobalStyle />
          <App />
        </GameContextProvider>
      </ThemeContextProvider>
    </BrowserRouter>
  </StrictMode>,
)