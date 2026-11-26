import { PageStyled } from '../styled/Page.styled'

export const Play = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <PageStyled>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Guess the invention" />
        <button type="submit">Guess</button>
      </form>
    </PageStyled>
  )
}