'use client'

import React, { useMemo, useState, useEffect } from 'react'
import { labels as initialLabels } from '../data/labels'
import Card from '../components/Card'
import FilterBar from '../components/FilterBar'
import SelectedBar from '../components/SelectedBar'
import Toast from '../components/Toast'
import { v4 as uuidv4 } from 'uuid'

export default function Page() {
  const [search, setSearch] = useState('')
  const [activeGenres, setActiveGenres] = useState<string[]>([])
  const [selected, setSelected] = useState<any[]>([])
  const [toasts, setToasts] = useState<{ id: string; text: string }[]>([])
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const t = (localStorage.getItem('theme') as 'dark' | 'light' | null) || 'dark'
    setTheme(t)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('selectedLabels')
    if (saved) {
      try {
        setSelected(JSON.parse(saved))
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('selectedLabels', JSON.stringify(selected))
  }, [selected])

  const genres = useMemo(() => Array.from(new Set(initialLabels.flatMap(l => l.genres))).sort(), [])

  const toggleGenre = (g: string) => setActiveGenres(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g])
  const clearFilters = () => { setSearch(''); setActiveGenres([]) }

  const filtered = useMemo(() => initialLabels.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase())
    const matchesGenre = activeGenres.length === 0 || activeGenres.every(g => l.genres.includes(g))
    return matchesSearch && matchesGenre
  }), [search, activeGenres])

  const toggleSelect = (label: any) => {
    const exists = selected.find((s: any) => s.name === label.name)
    if (exists) {
      setSelected(prev => prev.filter((p: any) => p.name !== label.name))
    } else {
      setSelected(prev => [...prev, label])
      if (!label.email) {
        const message = `Ingen email tilgængelig - ${label.note ?? 'Ingen note angivet'}`
        const id = uuidv4()
        setToasts(prev => [...prev, { id, text: message }])
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
      }
    }
  }

  const removeToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id))

  const clearSelected = () => setSelected([])

  const sendEmail = () => {
    const withEmail = selected.filter((s: any) => s.email)
    const withoutEmail = selected.filter((s: any) => !s.email)

    if (withEmail.length === 0) {
      const id = uuidv4()
      setToasts(prev => [...prev, { id, text: 'Ingen valgte labels har en email. Tjek listen for alternative upload-metoder.' }])
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
      return
    }

    const to = withEmail.map((w: any) => w.email).join(',')
    const subject = encodeURIComponent('Demo Submission')
    const bodyLines = [
      'Hej,',
      '',
      'Jeg sender en demo og vil gerne høre om I er interesserede.',
      '',
      'Venlig hilsen',
      ''
    ]
    const body = encodeURIComponent(bodyLines.join('\n'))

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`

    if (withoutEmail.length > 0) {
      const details = withoutEmail.map((w: any) => `- ${w.name}: ${w.note ?? 'Ingen note'}`).join('\n')
      const id = uuidv4()
      setToasts(prev => [...prev, { id, text: `Følgende labels har ingen email:\n${details}` }])
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 8000)
    }
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Premium Labels</h1>
            <p className="text-sm text-white/70">Find pladeselskaber til dine demoer — filtrer, vælg og send batch-email</p>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm text-white/70">Tema</label>
            <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} className="px-3 py-1 rounded-full bg-white/6">Skift</button>
          </div>
        </header>

        <FilterBar search={search} setSearch={setSearch} genres={genres} active={activeGenres} toggle={toggleGenre} clear={clearFilters} />

        <main className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map(l => (
            <Card key={l.name} label={l} onToggle={toggleSelect} isSelected={!!selected.find(s => s.name === l.name)} />
          ))}
        </main>

        <SelectedBar selected={selected} onClear={clearSelected} onSend={sendEmail} />

        <Toast toasts={toasts} remove={removeToast} />
      </div>
    </div>
  )
}
