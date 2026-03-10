import React, { useEffect } from 'react'

export default function DeleteModal({ project, onClose, onConfirm }) {
  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!project) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-slide-up">
          {/* Icon area */}
          <div className="px-6 pt-7 pb-2 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h2 id="delete-modal-title" className="text-lg font-bold text-gray-900 mb-2">
              Delete Project?
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              This will permanently delete{' '}
              <span className="font-semibold text-gray-800">"{project.name}"</span>
              {project.client && (
                <span> ({project.client})</span>
              )}{' '}
              and all its checklist progress. This action cannot be undone.
            </p>
          </div>

          {/* Footer buttons */}
          <div className="px-6 py-5 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Keep Project
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
