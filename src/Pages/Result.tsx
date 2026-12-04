import { useContext } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { GameContext } from '../contexts/GameContext'
import type { GameContextProps } from '../contexts/GameContext'
import { ResultStyled } from '../styled/Result.styled'

export const Result = () => {
  const { drawings, answers, points } = useContext<GameContextProps>(GameContext)

  if (answers.length < 5) {
    return <Navigate to="/play" />
  }

  return (
    <ResultStyled>
      <h1>Today's result</h1>
      <p className="score">{points} / 5</p>

      <ul>
        {answers.map((answer, index) => (
          <li key={answer.name} className={answer.correct ? 'correct' : 'wrong'}>
            {drawings[index] && <img src={drawings[index].image} alt={answer.name} />}

            <div className="text">
              <h2>{answer.name}</h2>
              <p>You guessed {answer.guess}</p>
            </div>

            <p className="status">{answer.correct ? 'Correct' : 'Wrong'}</p>
          </li>
        ))}
      </ul>

      <Link to="/">Back to start</Link>
    </ResultStyled>
  )
}