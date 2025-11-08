import React from 'react'
export default function HUD({ lowGraphics, setLowGraphics }){
  return (
    <div>
      <div className="absolute top-4 right-4 ui-panel px-4 py-3 rounded-2xl shadow-xl text-white font-display">
        <div className="flex items-center gap-6">
          <div><div className="text-yellow-300 font-display text-sm">★ Score</div><div id="score-placeholder" className="text-white font-semibold">0</div></div>
          <div><div className="text-emerald-300 font-display text-sm">⬆ Level</div><div id="level-placeholder" className="text-white font-semibold">1</div></div>
        </div>
      </div>
      <div className="absolute top-4 left-4 ui-panel px-3 py-2 rounded-2xl shadow-lg">
        <button onClick={()=>setLowGraphics(!lowGraphics)} className="ui-btn bg-sky-500">{lowGraphics ? '🌿 Low Graphics' : '⚡ High Graphics'}</button>
      </div>
    </div>
  )
}
