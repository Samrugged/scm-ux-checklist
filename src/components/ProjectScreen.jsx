import React, { useState, useMemo, useRef, useEffect } from 'react'
import { PHASES, PHASE_COLORS } from '../data/checklistData'

const PM_SECTION_ID = 'p1s4'

// ─── Progress helpers ─────────────────────────────────────────────────────────
function getSectionProgress(section, checkedItems, customPMQuestions = []) {
  const extras = section.id === PM_SECTION_ID ? customPMQuestions : []
  const allItems = [...section.items, ...extras]
  const total = allItems.length
  const done = allItems.filter(item => checkedItems[item.id]).length
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
}

function getPhaseProgress(phase, checkedItems, customPMQuestions = []) {
  const allItems = phase.sections.flatMap(s => {
    const extras = s.id === PM_SECTION_ID ? customPMQuestions : []
    return [...s.items, ...extras]
  })
  const total = allItems.length
  const done = allItems.filter(item => checkedItems[item.id]).length
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
}

function getOverallProgress(checkedItems, customPMQuestions = []) {
  const allItems = PHASES.flatMap(p =>
    p.sections.flatMap(s => {
      const extras = s.id === PM_SECTION_ID ? customPMQuestions : []
      return [...s.items, ...extras]
    })
  )
  const total = allItems.length
  const done = allItems.filter(item => checkedItems[item.id]).length
  return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
}

// ─── ProjectScreen ────────────────────────────────────────────────────────────
export default function ProjectScreen({ project, onBack, onToggleItem, onSetNote, onAddPMQuestion, onDeletePMQuestion }) {
  const [activePhase, setActivePhase] = useState(0)

  const checkedItems = project?.checkedItems ?? {}
  const itemNotes = project?.itemNotes ?? {}
  const customPMQuestions = project?.customPMQuestions ?? []

  const overall = useMemo(
    () => getOverallProgress(checkedItems, customPMQuestions),
    [checkedItems, customPMQuestions]
  )
  const phaseProgresses = useMemo(
    () => PHASES.map(phase => getPhaseProgress(phase, checkedItems, customPMQuestions)),
    [checkedItems, customPMQuestions]
  )

  const allComplete = overall.pct === 100
  const currentPhase = PHASES[activePhase]
  const currentColors = PHASE_COLORS[currentPhase.color]
  const currentPhaseProg = phaseProgresses[activePhase]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Sticky Top Header ── */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-lg px-1 py-1 -ml-1 flex-shrink-0"
              aria-label="Back to projects"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Projects</span>
            </button>
            <div className="h-4 w-px bg-gray-200 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-bold text-gray-900 truncate leading-tight">{project.name}</h1>
              {project.client && <p className="text-xs text-gray-500 truncate">{project.client}</p>}
            </div>
            <div className={`flex-shrink-0 text-center px-3 py-1.5 rounded-xl text-xs font-bold ${allComplete ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
              <div className="text-lg leading-tight">{overall.pct}%</div>
              <div className="font-normal opacity-75 text-xs">overall</div>
            </div>
          </div>

          <div className="mb-3">
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-bar-fill"
                style={{
                  width: `${overall.pct}%`,
                  background: allComplete
                    ? 'linear-gradient(90deg, #10B981, #34D399)'
                    : 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)',
                }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">{overall.done} of {overall.total} items complete</p>
          </div>

          <PhaseTabBar
            phases={PHASES}
            phaseProgresses={phaseProgresses}
            activePhase={activePhase}
            onSelectPhase={setActivePhase}
          />
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Phase header */}
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-1">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 shadow-sm"
              style={{ background: currentColors.hexLight, border: `1px solid ${currentColors.hexMid}` }}
            >
              {currentPhase.icon}
            </span>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Phase {currentPhase.number}: {currentPhase.name}</h2>
              <p className="text-sm text-gray-500">{currentPhase.description}</p>
            </div>
          </div>

          <div className="mt-3 p-3.5 rounded-xl border" style={{ background: currentColors.hexLight, borderColor: currentColors.hexMid }}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold" style={{ color: currentColors.hex }}>
                Phase {currentPhase.number} Progress
              </span>
              <span className="text-xs font-bold" style={{ color: currentColors.hex }}>
                {currentPhaseProg.done}/{currentPhaseProg.total} items · {currentPhaseProg.pct}%
              </span>
            </div>
            <div className="h-2.5 bg-white rounded-full overflow-hidden shadow-inner">
              <div className="h-full rounded-full progress-bar-fill" style={{ width: `${currentPhaseProg.pct}%`, background: currentColors.hex }} />
            </div>
          </div>
        </div>

        {/* All Phases Complete Banner */}
        {allComplete && (
          <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex items-center gap-4 animate-fade-in">
            <div className="text-4xl flex-shrink-0">🏆</div>
            <div>
              <h3 className="font-bold text-emerald-800 text-lg">Project Complete!</h3>
              <p className="text-sm text-emerald-600 mt-0.5">You've completed all 4 phases of the SCM UX framework. Excellent work!</p>
            </div>
          </div>
        )}

        {/* Phase Complete Banner */}
        {!allComplete && currentPhaseProg.pct === 100 && (
          <PhaseCompleteBanner
            phase={currentPhase}
            colors={currentColors}
            nextPhaseIndex={activePhase + 1}
            onAdvance={() => activePhase < 3 && setActivePhase(activePhase + 1)}
            hasNext={activePhase < 3}
          />
        )}

        {/* Section Accordions */}
        <div className="space-y-3">
          {currentPhase.sections.map((section, sIdx) => (
            <SectionAccordion
              key={section.id}
              section={section}
              sectionIndex={sIdx}
              checkedItems={checkedItems}
              itemNotes={itemNotes}
              customPMQuestions={customPMQuestions}
              phaseColors={currentColors}
              onToggleItem={onToggleItem}
              onSetNote={onSetNote}
              onAddPMQuestion={onAddPMQuestion}
              onDeletePMQuestion={onDeletePMQuestion}
            />
          ))}
        </div>

        <div className="h-12" />
      </main>
    </div>
  )
}

// ─── Phase Tab Bar ────────────────────────────────────────────────────────────
function PhaseTabBar({ phases, phaseProgresses, activePhase, onSelectPhase }) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-0.5" role="tablist">
      {phases.map((phase, idx) => {
        const prog = phaseProgresses[idx]
        const isActive = idx === activePhase
        const isComplete = prog.pct === 100
        const c = PHASE_COLORS[phase.color]

        let tabStyle = {}
        let tabClass = 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 whitespace-nowrap flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-1'

        if (isActive) {
          tabStyle = { background: c.hex, color: '#fff', boxShadow: `0 2px 8px ${c.hex}40` }
        } else if (isComplete) {
          tabStyle = { background: c.hexLight, color: c.hex, border: `1px solid ${c.hexMid}` }
        } else {
          tabClass += ' bg-gray-100 text-gray-500 hover:bg-gray-200'
        }

        return (
          <button key={phase.id} role="tab" aria-selected={isActive} onClick={() => onSelectPhase(idx)} style={tabStyle} className={tabClass}>
            {isComplete && !isActive
              ? <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              : <span className="text-sm leading-none">{phase.icon}</span>
            }
            <span className="hidden sm:inline">{phase.shortName}</span>
            <span className="sm:hidden">P{phase.number}</span>
            <span className={`text-xs ${isActive ? 'opacity-75' : 'opacity-60'}`}>{prog.pct}%</span>
          </button>
        )
      })}
    </div>
  )
}

// ─── Phase Complete Banner ────────────────────────────────────────────────────
function PhaseCompleteBanner({ phase, colors, onAdvance, hasNext, nextPhaseIndex }) {
  const nextPhase = PHASES[nextPhaseIndex]
  return (
    <div className="mb-6 p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center gap-4 animate-slide-up" style={{ background: colors.hexLight, borderColor: colors.hexMid }}>
      <div className="text-3xl flex-shrink-0">🎉</div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-900 text-base">Phase {phase.number} Complete!</h3>
        <p className="text-sm text-gray-600 mt-0.5">
          You've finished all tasks in <strong>{phase.name}</strong>.
          {hasNext && nextPhase && ` Ready to start ${nextPhase.name}?`}
        </p>
      </div>
      {hasNext && nextPhase && (
        <button onClick={onAdvance} className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 text-white text-sm font-semibold rounded-xl shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2" style={{ background: colors.hex }}>
          Next: {nextPhase.shortName}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
        </button>
      )}
    </div>
  )
}

// ─── Section Accordion ────────────────────────────────────────────────────────
function SectionAccordion({ section, sectionIndex, checkedItems, itemNotes, customPMQuestions, phaseColors, onToggleItem, onSetNote, onAddPMQuestion, onDeletePMQuestion }) {
  const [isOpen, setIsOpen] = useState(sectionIndex === 0)
  const isPMSection = section.id === PM_SECTION_ID
  const prog = getSectionProgress(section, checkedItems, customPMQuestions)
  const isComplete = prog.pct === 100

  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={isComplete ? { borderColor: phaseColors.hexMid } : { borderColor: '#E5E7EB' }}>
      {/* Header */}
      <button
        className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-300 rounded-t-2xl"
        onClick={() => setIsOpen(o => !o)}
        aria-expanded={isOpen}
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: isComplete ? phaseColors.hex : phaseColors.hexLight, border: `1px solid ${phaseColors.hexMid}` }}>
          {isComplete
            ? <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            : <span>{section.icon}</span>
          }
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-gray-900 text-sm truncate">{section.name}</span>
            <span className="text-xs font-bold flex-shrink-0 px-2 py-0.5 rounded-full" style={{ background: isComplete ? phaseColors.hex : phaseColors.hexLight, color: isComplete ? '#fff' : phaseColors.hex }}>
              {prog.done}/{prog.total}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full progress-bar-fill" style={{ width: `${prog.pct}%`, background: phaseColors.hex }} />
          </div>
        </div>
        <svg className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Content */}
      {isOpen && (
        <div className="border-t border-gray-100">
          {isPMSection ? (
            // ── PM Questionnaire: answer-mode rendering ──
            <div>
              {section.items.map((item) => (
                <PMQuestionItem
                  key={item.id}
                  item={item}
                  isChecked={!!checkedItems[item.id]}
                  answer={itemNotes[item.id] || ''}
                  phaseColors={phaseColors}
                  onToggle={() => onToggleItem(item.id)}
                  onSetAnswer={(text) => onSetNote(item.id, text)}
                />
              ))}
              {/* Custom questions */}
              {customPMQuestions.map((q) => (
                <PMQuestionItem
                  key={q.id}
                  item={q}
                  isChecked={!!checkedItems[q.id]}
                  answer={itemNotes[q.id] || ''}
                  phaseColors={phaseColors}
                  isCustom
                  onToggle={() => onToggleItem(q.id)}
                  onSetAnswer={(text) => onSetNote(q.id, text)}
                  onDelete={() => onDeletePMQuestion(q.id)}
                />
              ))}
              {/* Add custom question */}
              <AddPMQuestion phaseColors={phaseColors} onAdd={onAddPMQuestion} />
            </div>
          ) : (
            // ── Regular sections: checkbox + optional note ──
            <div className="divide-y divide-gray-50">
              {section.items.map((item) => (
                <ChecklistItemRow
                  key={item.id}
                  item={item}
                  isChecked={!!checkedItems[item.id]}
                  note={itemNotes[item.id] || ''}
                  phaseColors={phaseColors}
                  onToggle={() => onToggleItem(item.id)}
                  onSetNote={(text) => onSetNote(item.id, text)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── PM Question Item ─────────────────────────────────────────────────────────
function PMQuestionItem({ item, isChecked, answer, phaseColors, onToggle, onSetAnswer, onDelete, isCustom }) {
  const [answerText, setAnswerText] = useState(answer)
  const saveTimerRef = useRef(null)

  useEffect(() => { setAnswerText(answer) }, [answer])

  const handleChange = (e) => {
    const val = e.target.value
    setAnswerText(val)
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => onSetAnswer(val), 600)
  }

  const handleBlur = () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    onSetAnswer(answerText)
  }

  return (
    <div
      className="px-4 py-4 border-b border-gray-50 last:border-b-0 transition-colors"
      style={isChecked ? { background: '#F0FDF4' } : undefined}
    >
      {/* Question row */}
      <div className="flex items-start gap-3 mb-3">
        {/* Checkbox */}
        <button
          onClick={onToggle}
          className="flex-shrink-0 mt-0.5 focus:outline-none focus:ring-2 focus:ring-offset-1 rounded-md"
          role="checkbox"
          aria-checked={isChecked}
          aria-label={item.text}
          title={isChecked ? 'Mark as unanswered' : 'Mark as answered'}
        >
          <div
            className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-150"
            style={{ background: isChecked ? phaseColors.hex : 'transparent', borderColor: isChecked ? phaseColors.hex : '#D1D5DB' }}
          >
            {isChecked && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>

        {/* Question label */}
        <span
          className="flex-1 text-sm font-semibold leading-snug transition-colors duration-150"
          style={{ color: isChecked ? '#059669' : '#1F2937' }}
        >
          {item.text}
        </span>

        {/* Delete button for custom questions */}
        {isCustom && (
          <button
            onClick={onDelete}
            className="flex-shrink-0 p-1.5 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors focus:outline-none"
            title="Remove question"
            aria-label="Remove question"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>

      {/* Answer textarea */}
      <div className="ml-8">
        <div className="relative">
          <textarea
            value={answerText}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Type your answer here…"
            rows={answerText && answerText.length > 80 ? 3 : 2}
            className="w-full px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-300 rounded-xl border resize-none focus:outline-none focus:ring-2 leading-relaxed transition-all"
            style={{
              borderColor: answerText.trim() ? `${phaseColors.hex}40` : '#E5E7EB',
              background: answerText.trim() ? `${phaseColors.hex}05` : '#F9FAFB',
              '--tw-ring-color': phaseColors.hex,
            }}
          />
          {answerText.trim() && (
            <span className="absolute bottom-2 right-2.5 text-xs text-gray-300 pointer-events-none select-none">
              saved
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Add PM Question ──────────────────────────────────────────────────────────
function AddPMQuestion({ phaseColors, onAdd }) {
  const [isAdding, setIsAdding] = useState(false)
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isAdding) setTimeout(() => inputRef.current?.focus(), 50)
  }, [isAdding])

  const handleAdd = () => {
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
    setIsAdding(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleAdd()
    if (e.key === 'Escape') { setIsAdding(false); setText('') }
  }

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="w-full flex items-center gap-2 px-4 py-3.5 text-sm text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors border-t border-gray-100 focus:outline-none"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Add custom question
      </button>
    )
  }

  return (
    <div className="px-4 py-4 border-t border-gray-100" style={{ background: phaseColors.hexLight }}>
      <label className="block text-xs font-semibold mb-2" style={{ color: phaseColors.hex }}>
        New Question
      </label>
      <input
        ref={inputRef}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKey}
        placeholder="e.g. What are the reporting requirements?"
        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 text-gray-800 placeholder-gray-400"
        style={{ '--tw-ring-color': phaseColors.hex }}
        maxLength={200}
      />
      <div className="flex items-center gap-2 mt-2.5">
        <button
          onClick={() => { setIsAdding(false); setText('') }}
          className="px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleAdd}
          disabled={!text.trim()}
          className="px-4 py-1.5 text-xs font-semibold text-white rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: phaseColors.hex }}
        >
          Add Question
        </button>
      </div>
    </div>
  )
}

// ─── Regular Checklist Item Row ───────────────────────────────────────────────
function ChecklistItemRow({ item, isChecked, note, phaseColors, onToggle, onSetNote }) {
  const [isNoteOpen, setIsNoteOpen] = useState(false)
  const [noteText, setNoteText] = useState(note)
  const textareaRef = useRef(null)
  const saveTimerRef = useRef(null)

  useEffect(() => { setNoteText(note) }, [note])

  useEffect(() => {
    if (isNoteOpen) setTimeout(() => textareaRef.current?.focus(), 50)
  }, [isNoteOpen])

  const hasNote = note && note.trim().length > 0

  const handleNoteChange = (e) => {
    const val = e.target.value
    setNoteText(val)
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => onSetNote(val.trim()), 600)
  }

  const handleNoteBlur = () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    onSetNote(noteText.trim())
  }

  return (
    <div style={{ background: isChecked ? '#F0FDF4' : 'white' }}>
      {/* Main row */}
      <div className="flex items-start gap-3 px-4 py-3.5">
        {/* Checkbox */}
        <button
          className="flex-shrink-0 mt-0.5 focus:outline-none focus:ring-2 focus:ring-offset-1 rounded-md"
          onClick={onToggle}
          aria-checked={isChecked}
          role="checkbox"
          aria-label={item.text}
        >
          <div
            className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-150"
            style={{ background: isChecked ? phaseColors.hex : 'transparent', borderColor: isChecked ? phaseColors.hex : '#D1D5DB' }}
          >
            {isChecked && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>

        {/* Item text */}
        <button className="flex-1 text-left focus:outline-none min-w-0" onClick={onToggle}>
          <span
            className="text-sm leading-relaxed block transition-colors duration-150"
            style={{ color: isChecked ? '#059669' : '#374151' }}
          >
            {item.text}
          </span>
          {hasNote && !isNoteOpen && (
            <span className="mt-1 flex items-center gap-1 text-xs text-gray-400">
              <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
              <span className="truncate max-w-xs italic">{note}</span>
            </span>
          )}
        </button>

        {/* Note toggle button */}
        <button
          onClick={() => setIsNoteOpen(o => !o)}
          className="flex-shrink-0 mt-0.5 p-1.5 rounded-lg transition-all duration-150 focus:outline-none hover:opacity-100"
          style={
            isNoteOpen
              ? { background: phaseColors.hexLight, color: phaseColors.hex, opacity: 1 }
              : hasNote
              ? { background: phaseColors.hexLight, color: phaseColors.hex, opacity: 0.85 }
              : { color: '#CBD5E1', opacity: 0.7 }
          }
          title={hasNote ? 'Edit note' : 'Add note'}
          aria-label={hasNote ? 'Edit note' : 'Add note'}
        >
          {hasNote ? (
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          )}
        </button>
      </div>

      {/* Note Panel */}
      {isNoteOpen && (
        <div className="px-4 pb-4" style={{ background: `${phaseColors.hex}06` }}>
          <div className="rounded-xl overflow-hidden border" style={{ borderColor: `${phaseColors.hex}30` }}>
            <textarea
              ref={textareaRef}
              value={noteText}
              onChange={handleNoteChange}
              onBlur={handleNoteBlur}
              placeholder="Add a note for this task… (e.g., outcome, blockers, links)"
              className="w-full px-3.5 py-3 text-sm text-gray-700 placeholder-gray-400 bg-white resize-none focus:outline-none leading-relaxed"
              rows={3}
              style={{ borderBottom: `1px solid ${phaseColors.hex}20` }}
            />
            <div className="flex items-center justify-between px-3.5 py-2" style={{ background: phaseColors.hexLight }}>
              <span className="text-xs text-gray-400">
                {noteText.trim() ? `${noteText.trim().length} chars · auto-saved` : 'Auto-saved on change'}
              </span>
              <button
                onClick={() => {
                  if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
                  onSetNote(noteText.trim())
                  setIsNoteOpen(false)
                }}
                className="text-xs font-semibold px-3 py-1 rounded-lg transition-colors"
                style={{ background: phaseColors.hex, color: '#fff' }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
