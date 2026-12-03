export const getDay = () => {
  const startDate = new Date(2026, 11, 1)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return Math.round((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
}