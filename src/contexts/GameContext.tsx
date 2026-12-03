import { createContext, useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { SANITY_URL, DRAWINGS_QUERY } from '../data/api'
import { getDay } from '../utils/getDay'
import type { Drawing, DrawingsResponse } from '../types/drawing.types'
import type { ProviderProps } from './ThemeContext'

export type Answer = {
  name: string,
  guess: string,
  correct: boolean
}

export type GameContextProps = {
  drawings: Drawing[],
  answers: Answer[],
  points: number,
  addAnswer: (guess: string) => void
}

export const GameContext = createContext<GameContextProps>({
  drawings: [],
  answers: [],
  points: 0,
  addAnswer: () => {}
})

const getTodaysDrawings = (allDrawings: Drawing[]) => {
  const todaysDrawings: Drawing[] = []
  const start = (getDay() - 1) * 5

  for (let i = 0; i < 5; i++) {
    todaysDrawings.push(allDrawings[(start + i) % allDrawings.length])
  }

  return todaysDrawings
}

const getSavedAnswers = () => {
  const saved = localStorage.getItem('game')

  if (saved) {
    const game = JSON.parse(saved)

    if (game.date === new Date().toDateString()) {
      return game.answers
    }
  }

  return []
}

export const GameContextProvider = ({ children }: ProviderProps) => {
  const { data } = useFetch<DrawingsResponse>(`${SANITY_URL}?query=${encodeURIComponent(DRAWINGS_QUERY)}`)
  const [answers, setAnswers] = useState<Answer[]>(getSavedAnswers())

  const drawings = data ? getTodaysDrawings(data.result) : []
  const points = answers.filter((answer) => answer.correct).length

  const addAnswer = (guess: string) => {
    const drawing = drawings[answers.length]
    const newAnswers = [...answers, { name: drawing.name, guess, correct: guess === drawing.name }]
    const newPoints = newAnswers.filter((answer) => answer.correct).length

    setAnswers(newAnswers)
    localStorage.setItem('game', JSON.stringify({
      date: new Date().toDateString(),
      answers: newAnswers,
      points: newPoints
    }))
  }

  return (
    <GameContext.Provider value={{ drawings, answers, points, addAnswer }}>
      {children}
    </GameContext.Provider>
  )
}