import { Modal } from '../Modal/Modal'
import { SettingsStyled } from './Settings.styled'

type SettingsProps = {
  onClose: () => void
}

export const Settings = ({ onClose }: SettingsProps) => {
  return (
    <Modal title="Settings" onClose={onClose}>
      <SettingsStyled>
        <ul>
          <li>
            <label>
              Answer corrections
              <input type="checkbox" defaultChecked />
            </label>
          </li>
          <li>
            <label>
              Colorblind mode
              <input type="checkbox" />
            </label>
          </li>
        </ul>

        <button type="button">Delete all my data</button>
      </SettingsStyled>
    </Modal>
  )
}