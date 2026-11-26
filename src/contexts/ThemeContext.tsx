import { createContext, useState } from 'react'
import { ThemeProvider } from 'styled-components'
import { darkTheme, lightTheme } from '../styled/Theme.styled'

export type ThemeMode = 'light' | 'dark'

export type ThemeContextProps = {
  mode: ThemeMode,
  toggleTheme: () => void
}

export type ProviderProps = {
  children: React.ReactNode
}

export const ThemeContext = createContext<ThemeContextProps>({
  mode: 'dark',
  toggleTheme: () => {}
})

export const ThemeContextProvider = ({ children }: ProviderProps) => {
  const [mode, setMode] = useState<ThemeMode>(
    localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  )

  const toggleTheme = () => {
    const newMode = mode === 'dark' ? 'light' : 'dark'

    setMode(newMode)
    localStorage.setItem('theme', newMode)
  }

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}