import { LuX } from 'react-icons/lu'
import { ModalStyled } from './Modal.styled'

type ModalProps = {
  title: string,
  onClose: () => void,
  children: React.ReactNode
}

export const Modal = ({ title, onClose, children }: ModalProps) => {
  return (
    <ModalStyled>
      <div className="modal">
        <h2>{title}</h2>
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          <LuX />
        </button>
        {children}
      </div>
    </ModalStyled>
  )
}