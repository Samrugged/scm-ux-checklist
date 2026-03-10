import React from 'react'
import { PHASES, PHASE_COLORS } from '../data/checklistData'

// ─── Compute progress helpers ─────────────────────────────────────────────────
function computePhaseProgress(phase, checkedItems) {
  const allIds = phase.sections.flatMap(s => s.items.map(i => i.id))
  const total = allIds.length
  const done = allIds.filter(id => checkedItems[id]).length
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
}

function computeOverallProgress(checkedItems) {
  const allIds = PHASES.flatMap(p => p.sections.flatMap(s => s.items.map(i => i.id)))
  const total = allIds.length
  const done = allIds.filter(id => checkedItems[id]).length
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

// ─── HomeScreen ───────────────────────────────────────────────────────────────
export default function HomeScreen({ projects, onOpenProject, onDeleteProject, onNewProject }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50">
      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-gray-900 leading-tight truncate">SCM UX Checklist</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Supply Chain Management Design Framework</p>
            </div>
          </div>
          <button
            onClick={onNewProject}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all duration-150 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">New Project</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </header>

      {/* ── Body ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page title row */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {projects.length === 0
                ? 'Create your first project to get started'
                : `${projects.length} project${projects.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          {/* Phase legend */}
          {projects.length > 0 && (
            <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
              {PHASES.map((phase) => {
                const c = PHASE_COLORS[phase.color]
                return (
                  <span key={phase.id} className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.hex }} />
                    {phase.shortName}
                  </span>
                )
              })}
            </div>
          )}
        </div>

        {/* Empty state */}
        {projects.length === 0 && <EmptyState onNewProject={onNewProject} />}

        {/* Project grid */}
        {projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => onOpenProject(project.id)}
                onDelete={() => onDeleteProject(project.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, onOpen, onDelete }) {
  const overall = computeOverallProgress(project.checkedItems)
  const phaseProgresses = PHASES.map(phase => computePhaseProgress(phase, project.checkedItems))
  const allComplete = overall.pct === 100

  return (
    <div className={`bg-white rounded-2xl shadow-sm border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 flex flex-col overflow-hidden ${allComplete ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-gray-200'}`}>
      {/* Card top color bar */}
      <div className="h-1.5 w-full relative overflow-hidden bg-gray-100 rounded-t-2xl">
        <div
          className="h-full progress-bar-fill rounded-full"
          style={{
            width: `${overall.pct}%`,
            background: allComplete
              ? 'linear-gradient(90deg, #10B981, #34D399)'
              : 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)',
          }}
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-gray-900 text-base leading-tight truncate">{project.name}</h3>
              {allComplete && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full flex-shrink-0">
                  <span>🏆</span> Complete
                </span>
              )}
            </div>
            {project.client && (
              <p className="text-sm text-gray-500 mt-0.5 truncate">{project.client}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">{formatDate(project.createdAt)}</p>
          </div>
        </div>

        {/* Phase progress indicators */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {PHASES.map((phase, idx) => {
            const prog = phaseProgresses[idx]
            const c = PHASE_COLORS[phase.color]
            const isComplete = prog.pct === 100
            const hasStarted = prog.done > 0

            return (
              <div key={phase.id} className="flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all ${
                    isComplete
                      ? 'text-white shadow-sm'
                      : hasStarted
                      ? 'text-white shadow-sm opacity-80'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                  style={isComplete || hasStarted ? { background: c.hex } : undefined}
                  title={`${phase.name}: ${prog.pct}%`}
                >
                  {isComplete ? '✓' : phase.number}
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                  <div
                    className="h-full rounded-full progress-bar-fill"
                    style={{ width: `${prog.pct}%`, background: c.hex }}
                  />
                </div>
                <span className="text-xs text-gray-400">{prog.pct}%</span>
              </div>
            )
          })}
        </div>

        {/* Overall progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-medium text-gray-600">Overall Progress</span>
            <span className="text-xs font-bold text-gray-800">{overall.pct}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full progress-bar-fill"
              style={{
                width: `${overall.pct}%`,
                background: allComplete
                  ? 'linear-gradient(90deg, #10B981, #34D399)'
                  : 'linear-gradient(90deg, #6366F1, #8B5CF6)',
              }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">{overall.done} of {overall.total} items</p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-100">
          <button
            onClick={onOpen}
            className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Open
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            title="Delete project"
            aria-label="Delete project"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ onNewProject }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center mb-6 shadow-sm">
        <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">No projects yet</h3>
      <p className="text-gray-500 max-w-sm mb-8 text-sm leading-relaxed">
        Create your first SCM UX project to start tracking design progress across all 4 phases of the framework.
      </p>
      <button
        onClick={onNewProject}
        className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Create First Project
      </button>

      {/* Phase preview pills */}
      <div className="flex flex-wrap justify-center gap-2 mt-10">
        {PHASES.map((phase) => {
          const c = PHASE_COLORS[phase.color]
          return (
            <span
              key={phase.id}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{
                background: c.hexLight,
                color: c.hex,
                borderColor: c.hexMid,
              }}
            >
              <span>{phase.icon}</span>
              {phase.shortName}
            </span>
          )
        })}
      </div>
    </div>
  )
}
