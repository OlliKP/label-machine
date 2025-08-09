'use client'
import { motion, AnimatePresence } from 'framer-motion'
import React from 'react'

type ToastItem = { id: string; text: string }

export default function Toast({ toasts, remove }: { toasts: ToastItem[]; remove: (id: string) => void }) {
  return (
    <div className="fixed top-6 right-6 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="bg-gray-900/90 text-white px-4 py-2 rounded-lg shadow-lg backdrop-blur whitespace-pre-wrap max-w-xs"                    onClick={() => remove(t.id)}
          >
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
