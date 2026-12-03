import { getDay } from '../../utils/getDay'
import { InfoBoxStyled } from './InfoBox.styled'

export const InfoBox = () => {
  const today = new Date()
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
          <td>{getDay()}</td>
        </tr>
        <tr>
          <th>Date</th>
          <td>{month} {today.getDate()} {today.getFullYear()}</td>
        </tr>
      </tbody>
    </InfoBoxStyled>
  )
}