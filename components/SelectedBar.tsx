'use client'
import React from 'react'

export default function SelectedBar({ selected, onClear, onSend }: { selected: any[]; onClear: () => void; onSend: () => void }) {
  if (selected.length === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-slate-900/90 to-slate-800/90 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-4 z-40">
      <div className="text-sm">{selected.length} valgt</div>
      <button onClick={onClear} className="text-sm bg-white/6 px-3 py-1 rounded-full">Ryd</button>
      <button onClick={onSend} className="text-sm bg-accent px-3 py-1 rounded-full">Send Email</button>
    </div>
  )
}
