import React, { useState } from 'react'
import { motion } from 'framer-motion'
export default function QuestionModal({ data, onClose }){
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState(null)
  function submit(val){
    const normalized = (data.answer||'').trim().toLowerCase()
    const u = String(val||'').trim().toLowerCase()
    const correct = normalized === u || normalized.split('/').map(x=>x.trim()).includes(u)
    if(correct){ setFeedback({ text: '✅ Correct!', ok:true }); setTimeout(()=> onClose && onClose({ correct:true, blockId: data.blockId }), 400) }
    else { setFeedback({ text: '❌ Wrong — try again', ok:false }); setTimeout(()=> setFeedback(null), 700) }
  }
  return (
    <div className="fixed inset-0 flex items-end md:items-center justify-center p-4 bg-black/50 backdrop-blur-sm z-50">
      <motion.div initial={{ y: 80, opacity:0 }} animate={{ y:0, opacity:1 }} exit={{ y: 80, opacity:0 }} transition={{ type:'spring', stiffness:120 }} className="w-full md:w-[640px] ui-panel rounded-3xl p-6 text-white">
        <h2 className="text-3xl font-display text-yellow-300 mb-2 text-center">Question</h2>
        <p className="text-xl text-center mb-4">{data.question}</p>
        <div className="grid grid-cols-1 gap-3">
          <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Type your answer" className="p-3 rounded-xl text-black" />
          <div className="flex justify-end gap-3">
            <button onClick={()=> submit(input)} className="ui-btn bg-emerald-400 text-black">Submit</button>
            <button onClick={()=> { onClose && onClose({ correct:false, cancelled:true }); }} className="ui-btn bg-gray-200 text-black">Cancel</button>
          </div>
        </div>
        {feedback && <div className={`mt-3 text-center ${feedback.ok ? 'text-green-300' : 'text-red-300'} font-semibold`}>{feedback.text}</div>}
      </motion.div>
    </div>
  )
}
