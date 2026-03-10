import React, { useEffect, useState } from 'react'

const TOAST_ICONS = {
  success: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ),
  error: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ),
  info: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
  ),
}

const TOAST_STYLES = {
  success: {
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#065F46',
    icon: '#10B981',
  },
  error: {
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#7F1D1D',
    icon: '#EF4444',
  },
  info: {
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1E3A8A',
    icon: '#3B82F6',
  },
}

export default function Toast({ message, type = 'success', onDismiss }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Animate in
    const t1 = setTimeout(() => setVisible(true), 10)
    return () => clearTimeout(t1)
  }, [])

  const styles = TOAST_STYLES[type] ?? TOAST_STYLES.info
  const icon = TOAST_ICONS[type] ?? TOAST_ICONS.info

  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 transition-all duration-300"
      style={{
        transform: `translateX(-50%) translateY(${visible ? '0' : '20px'})`,
        opacity: visible ? 1 : 0,
      }}
      role="status"
      aria-live="polite"
    >
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium border max-w-sm"
        style={{
          background: styles.bg,
          borderColor: styles.border,
          color: styles.text,
        }}
      >
        <span style={{ color: styles.icon }}>{icon}</span>
        <span className="flex-1">{message}</span>
        <button
          onClick={onDismiss}
          className="ml-2 opacity-50 hover:opacity-100 transition-opacity flex-shrink-0"
          aria-label="Dismiss"
          style={{ color: styles.text }}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
