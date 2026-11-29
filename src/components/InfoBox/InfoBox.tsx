import { InfoBoxStyled } from './InfoBox.styled'

export const InfoBox = () => {
  const startDate = new Date(2026, 10, 30)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const day = Math.round((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
  const month = today.toLocaleDateString('en-US', { month: 'short' })

  return (
    <InfoBoxStyled>
      <tbody>
        <tr>
          <th>Project</th>
          <td className="project">Patently</td>
        </tr>
        <tr>
          <th>Day</th>
          <td>{day}</td>
        </tr>
        <tr>
          <th>Date</th>
          <td>{month} {today.getDate()} {today.getFullYear()}</td>
        </tr>
      </tbody>
    </InfoBoxStyled>
  )
}