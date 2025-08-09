'use client'
import React from 'react'
import { motion } from 'framer-motion'

export default function FilterBar({ search, setSearch, genres, active, toggle, clear }: { search: string; setSearch: (s: string) => void; genres: string[]; active: string[]; toggle: (g: string) => void; clear: () => void }) {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Søg label..." className="bg-transparent border border-white/8 rounded-full px-4 py-2 text-white placeholder-white/50 w-72" />
        <button onClick={clear} className="text-sm text-white/60">Ryd</button>
      </div>

      <div className="flex flex-wrap gap-2">
        {genres.map((g) => {
          const isActive = active.includes(g)
          return (
            <motion.button key={g} onClick={() => toggle(g)} whileTap={{ scale: 0.95 }} className={`text-sm px-3 py-1 rounded-full ${isActive ? 'bg-accent text-black' : 'bg-white/6 text-white'}`}>
              {g}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
