'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import React from 'react'

export default function Card({ label, onToggle, isSelected }: { label: any; onToggle: (l: any) => void; isSelected: boolean }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-gradient-to-br ${isSelected ? 'from-slate-800/90 to-slate-700/80 ring-2 ring-accent' : 'from-slate-900/80 to-slate-800/60'} rounded-2xl p-4 flex flex-col shadow-lg`}
    >
      <div className="relative w-full h-36 rounded-lg overflow-hidden bg-white/5">
        <Image src={label.image} alt={label.name} fill style={{ objectFit: 'cover' }} />
      </div>
      <div className="mt-3">
        <h3 className="text-white text-lg font-semibold">{label.name}</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {label.genres.map((g: string) => (
            <span key={g} className="text-xs px-3 py-1 bg-white/6 rounded-full bg-slate-800 text-gray-100">{g}</span>
          ))}
        </div>
      </div>
      <div className="mt-auto flex items-center gap-3 pt-3">
        <a href={label.link} target="_blank" rel="noreferrer" className="text-sm text-white/80 hover:underline">Website</a>
        <button onClick={() => onToggle(label)} className={`ml-auto rounded-full px-3 py-1 text-sm ${isSelected ? 'bg-accent text-black' : 'bg-white/6 text-white/90 hover:bg-white/12'}`}>
          {isSelected ? 'Fjern' : 'Tilføj'}
        </button>
      </div>
    </motion.article>
  )
}
