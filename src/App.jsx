import React, { useState, useEffect, useRef, useCallback } from 'react'
import HomeScreen from './components/HomeScreen'
import ProjectScreen from './components/ProjectScreen'
import NewProjectModal from './components/NewProjectModal'
import DeleteModal from './components/DeleteModal'
import Toast from './components/Toast'

const STORAGE_KEY = 'scm-ux-projects-v1'

// ─── Generate a UUID ──────────────────────────────────────────────────────────
const genId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36)

// ─── Load from localStorage ───────────────────────────────────────────────────
const loadProjects = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [projects, setProjects] = useState(() => loadProjects())
  const [activeProjectId, setActiveProjectId] = useState(null)
  const [showNewModal, setShowNewModal] = useState(false)
  const [deleteTargetId, setDeleteTargetId] = useState(null)
  const [toast, setToast] = useState(null) // { message, type }
  const [saveStatus, setSaveStatus] = useState('idle') // 'idle' | 'saving' | 'saved'

  const saveTimerRef = useRef(null)
  const toastTimerRef = useRef(null)
  const isInitialMount = useRef(true)

  // ─── Persist to localStorage ─────────────────────────────────────────────
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    setSaveStatus('saving')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
        setSaveStatus('saved')
        setTimeout(() => setSaveStatus('idle'), 2000)
      } catch (err) {
        console.error('Failed to save projects:', err)
        setSaveStatus('idle')
      }
    }, 400)
    return () => clearTimeout(saveTimerRef.current)
  }, [projects])

  // ─── Dismiss toast after delay ───────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 3200)
  }, [])

  // ─── Create project ───────────────────────────────────────────────────────
  const handleCreateProject = useCallback((name, client) => {
    const newProject = {
      id: genId(),
      name: name.trim(),
      client: client.trim(),
      createdAt: new Date().toISOString(),
      checkedItems: {},
    }
    setProjects(prev => [newProject, ...prev])
    setShowNewModal(false)
    showToast(`"${name.trim()}" project created!`, 'success')
  }, [showToast])

  // ─── Delete project ───────────────────────────────────────────────────────
  const handleDeleteProject = useCallback((projectId) => {
    const project = projects.find(p => p.id === projectId)
    setProjects(prev => prev.filter(p => p.id !== projectId))
    setDeleteTargetId(null)
    if (activeProjectId === projectId) setActiveProjectId(null)
    showToast(`"${project?.name || 'Project'}" deleted.`, 'error')
  }, [projects, activeProjectId, showToast])

  // ─── Toggle checklist item ────────────────────────────────────────────────
  const handleToggleItem = useCallback((projectId, itemId) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p
        return {
          ...p,
          checkedItems: {
            ...p.checkedItems,
            [itemId]: !p.checkedItems[itemId],
          },
        }
      })
    )
  }, [])

  // ─── Add custom PM question ───────────────────────────────────────────────
  const handleAddPMQuestion = useCallback((projectId, text) => {
    const newQ = { id: `cpm_${genId()}`, text: text.trim() }
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p
        return { ...p, customPMQuestions: [...(p.customPMQuestions || []), newQ] }
      })
    )
  }, [])

  // ─── Delete custom PM question ────────────────────────────────────────────
  const handleDeletePMQuestion = useCallback((projectId, questionId) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p
        const { [questionId]: _n, ...restNotes } = p.itemNotes || {}
        const { [questionId]: _c, ...restChecked } = p.checkedItems || {}
        return {
          ...p,
          customPMQuestions: (p.customPMQuestions || []).filter(q => q.id !== questionId),
          itemNotes: restNotes,
          checkedItems: restChecked,
        }
      })
    )
  }, [])

  // ─── Set item note ────────────────────────────────────────────────────────
  const handleSetNote = useCallback((projectId, itemId, noteText) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p
        return {
          ...p,
          itemNotes: {
            ...(p.itemNotes || {}),
            [itemId]: noteText,
          },
        }
      })
    )
  }, [])

  // ─── Computed values ──────────────────────────────────────────────────────
  const activeProject = projects.find(p => p.id === activeProjectId) ?? null
  const deleteTarget = projects.find(p => p.id === deleteTargetId) ?? null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Save Status Indicator ── */}
      <SaveStatusBadge status={saveStatus} />

      {/* ── Main View ── */}
      {!activeProjectId ? (
        <HomeScreen
          projects={projects}
          onOpenProject={setActiveProjectId}
          onDeleteProject={(id) => setDeleteTargetId(id)}
          onNewProject={() => setShowNewModal(true)}
        />
      ) : (
        <ProjectScreen
          project={activeProject}
          onBack={() => setActiveProjectId(null)}
          onToggleItem={(itemId) => handleToggleItem(activeProjectId, itemId)}
          onSetNote={(itemId, text) => handleSetNote(activeProjectId, itemId, text)}
          onAddPMQuestion={(text) => handleAddPMQuestion(activeProjectId, text)}
          onDeletePMQuestion={(qId) => handleDeletePMQuestion(activeProjectId, qId)}
        />
      )}

      {/* ── New Project Modal ── */}
      {showNewModal && (
        <NewProjectModal
          onClose={() => setShowNewModal(false)}
          onCreate={handleCreateProject}
        />
      )}

      {/* ── Delete Confirmation Modal ── */}
      {deleteTargetId && (
        <DeleteModal
          project={deleteTarget}
          onClose={() => setDeleteTargetId(null)}
          onConfirm={() => handleDeleteProject(deleteTargetId)}
        />
      )}

      {/* ── Toast ── */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  )
}

// ─── Save Status Badge ────────────────────────────────────────────────────────
function SaveStatusBadge({ status }) {
  if (status === 'idle') return null
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shadow-md transition-all duration-300 animate-fade-in"
      style={{
        background: status === 'saving' ? '#FEF3C7' : '#D1FAE5',
        color: status === 'saving' ? '#92400E' : '#065F46',
        border: `1px solid ${status === 'saving' ? '#FDE68A' : '#A7F3D0'}`,
      }}
    >
      {status === 'saving' ? (
        <>
          <SpinnerIcon />
          Saving…
        </>
      ) : (
        <>
          <CheckCircleSmIcon />
          Saved
        </>
      )}
    </div>
  )
}

function SpinnerIcon() {
  return (
    <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}

function CheckCircleSmIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  )
}
