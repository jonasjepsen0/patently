import { useContext, useState } from 'react'
import { LuSun, LuMoon, LuVolume2, LuVolumeOff, LuSettings2, LuUser } from 'react-icons/lu'
import { ThemeContext } from '../../contexts/ThemeContext'
import type { ThemeContextProps } from '../../contexts/ThemeContext'
import { Settings } from '../Settings/Settings'
import { Profile } from '../Profile/Profile'
import { HeaderStyled } from './Header.styled'

export const Header = () => {
  const { mode, toggleTheme } = useContext<ThemeContextProps>(ThemeContext)
  const [muted, setMuted] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <>
      <HeaderStyled>
        <button type="button" aria-label="Toggle theme" onClick={toggleTheme}>
          {mode === 'dark' ? <LuSun /> : <LuMoon />}
        </button>
        <button type="button" aria-label="Sound" onClick={() => setMuted(!muted)}>
          {muted ? <LuVolumeOff /> : <LuVolume2 />}
        </button>
        <button type="button" aria-label="Settings" onClick={() => setSettingsOpen(true)}>
          <LuSettings2 />
        </button>
        <button type="button" aria-label="Profile" onClick={() => setProfileOpen(true)}>
          <LuUser />
        </button>
      </HeaderStyled>

      {settingsOpen && <Settings onClose={() => setSettingsOpen(false)} />}
      {profileOpen && <Profile onClose={() => setProfileOpen(false)} />}
    </>
  )
}