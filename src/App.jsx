import React, { useState } from 'react'
import Game from './Game'
import HUD from './ui/HUD'
import QuestionModal from './ui/QuestionModal'
export default function App(){
  const [modalData, setModalData] = useState(null)
  const [lowGraphics, setLowGraphics] = useState(false)
  const handleOpen = (data) => setModalData(data)
  const handleClose = (result) => setModalData(null)
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <Game onOpenQuestion={handleOpen} lowGraphics={lowGraphics} />
      <HUD lowGraphics={lowGraphics} setLowGraphics={setLowGraphics} />
      {modalData && <QuestionModal data={modalData} onClose={handleClose} />}
    </div>
  )
}
