import { Link } from 'react-router-dom'
import { PageStyled } from '../styled/Page.styled'

export const NotFound = () => {
  return (
    <PageStyled>
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/">Back to start</Link>
    </PageStyled>
  )
}