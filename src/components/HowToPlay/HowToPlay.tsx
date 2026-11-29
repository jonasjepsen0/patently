import { useState } from 'react'
import { LuCircleHelp } from 'react-icons/lu'
import { Modal } from '../Modal/Modal'
import { HowToPlayStyled } from './HowToPlay.styled'

export const HowToPlay = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <HowToPlayStyled type="button" onClick={() => setOpen(true)}>
        <LuCircleHelp />
        How to play
      </HowToPlayStyled>

      {open && (
        <Modal title="How to play" onClose={() => setOpen(false)}>
          <ol>
            <li>Every day there are 5 new patent drawings.</li>
            <li>Type the name of the invention you think the drawing shows.</li>
            <li>Press Enter to fix small spelling mistakes, then press Enter again to guess.</li>
            <li>After each guess the correct answer is shown.</li>
            <li>You get 1 point for every correct answer.</li>
            <li>Come back tomorrow for a new game.</li>
          </ol>
        </Modal>
      )}
    </>
  )
}