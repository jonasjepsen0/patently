import { useState } from 'react'
import { Modal } from '../Modal/Modal'
import { ProfileStyled } from './Profile.styled'

type ProfileProps = {
  onClose: () => void
}

export const Profile = ({ onClose }: ProfileProps) => {
  const [name, setName] = useState(localStorage.getItem('name') || '')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    localStorage.setItem('name', name)
    onClose()
  }

  return (
    <Modal title="Profile" onClose={onClose}>
      <ProfileStyled>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <button type="submit">Save</button>
        </form>
      </ProfileStyled>
    </Modal>
  )
}