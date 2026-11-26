import { Link } from 'react-router-dom'
import { PageStyled } from '../styled/Page.styled'

export const Result = () => {
  return (
    <PageStyled>
      <h1>Today's result</h1>
      <Link to="/">Back to start</Link>
    </PageStyled>
  )
}