import { useContext, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { GameContext } from '../contexts/GameContext'
import type { GameContextProps } from '../contexts/GameContext'
import { correctGuess } from '../utils/correctGuess'
import { PlayStyled } from '../styled/Play.styled'

export const Play = () => {
  const { drawings, answers, addAnswer } = useContext<GameContextProps>(GameContext)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('')
  const [showAnswer, setShowAnswer] = useState(false)

  const index = showAnswer ? answers.length - 1 : answers.length
  const drawing = drawings[index]

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const invention = correctGuess(guess)

    if (!invention) {
      setMessage('Unknown invention, try again')
      return
    }

    setMessage('')

    if (invention !== guess) {
      setGuess(invention)
      return
    }

    addAnswer(invention)
    setGuess('')
    setShowAnswer(true)
  }

  if (answers.length === 5 && !showAnswer) {
    return <Navigate to="/result" />
  }

  if (!drawing) {
    return null
  }

  return (
    <PlayStyled>
      <p className="progress">{index + 1} / 5</p>
      <img src={drawing.image} alt="Patent drawing" />

      {showAnswer ? (
        <div className="answer">
          <p>{answers[index].correct ? 'Correct!' : 'Wrong!'} It was {drawing.name}</p>

          {answers.length < 5 ? (
            <button type="button" onClick={() => setShowAnswer(false)}>Next</button>
          ) : (
            <Link to="/result">See result</Link>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Guess the invention"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
          />
          <button type="submit">Guess</button>

          {message && <p className="message">{message}</p>}
        </form>
      )}
    </PlayStyled>
  )
}