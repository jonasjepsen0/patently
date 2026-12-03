import { inventions } from '../data/inventions.ts'

const countSameLetters = (guess: string, name: string) => {
  let position = 0
  let count = 0

  for (const letter of guess) {
    const found = name.indexOf(letter, position)

    if (found !== -1) {
      count++
      position = found + 1
    }
  }

  return count
}

export const correctGuess = (guess: string) => {
  const text = guess.toLowerCase().trim()
  let bestMatch = ''
  let bestScore = 0

  for (const invention of inventions) {
    const name = invention.toLowerCase()
    const score = countSameLetters(text, name) / Math.max(text.length, name.length)

    if (score > bestScore) {
      bestScore = score
      bestMatch = invention
    }
  }

  if (bestScore >= 0.7) {
    return bestMatch
  }

  return ''
}