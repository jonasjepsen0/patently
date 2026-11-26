import { LuCircleHelp } from 'react-icons/lu'
import { HowToPlayStyled } from './HowToPlay.styled'

export const HowToPlay = () => {
  return (
    <HowToPlayStyled type="button">
      <LuCircleHelp />
      How to play
    </HowToPlayStyled>
  )
}