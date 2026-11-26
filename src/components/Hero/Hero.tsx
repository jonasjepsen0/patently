import { Link } from 'react-router-dom'
import { HeroStyled } from './Hero.styled'

export const Hero = () => {
  return (
    <HeroStyled>
      <h1 data-text="Patently">Patently</h1>
      <p>Daily patent guessing game</p>

      <Link to="/play">Start game</Link>

      <ul className="cards">
        <li className="active">?</li>
        <li>?</li>
        <li>?</li>
        <li>?</li>
        <li>?</li>
      </ul>
    </HeroStyled>
  )
}