// ─────────────────────────────────────────────────────────────────────────────
// SCM UX Project Checklist — Static Framework Data
// 4 Phases · 16 Sections · 76 Items
// ─────────────────────────────────────────────────────────────────────────────

export const PHASES = [
  {
    id: 'phase1',
    number: 1,
    name: 'Requirements Gathering',
    shortName: 'Requirements',
    color: 'indigo',
    icon: '📋',
    description: 'Define project scope, gather stakeholder insights, and prioritize features',
    sections: [
      {
        id: 'p1s1',
        name: 'Kickoff Meeting',
        icon: '🚀',
        items: [
          { id: 'p1s1i1', text: 'Schedule and confirm kickoff meeting with all key stakeholders' },
          { id: 'p1s1i2', text: 'Prepare and distribute detailed kickoff meeting agenda in advance' },
          { id: 'p1s1i3', text: 'Define and align on project scope, goals, and success criteria' },
          { id: 'p1s1i4', text: 'Identify all key stakeholders, roles, and decision-making hierarchy' },
        ],
      },
      {
        id: 'p1s2',
        name: 'Stakeholder Interviews',
        icon: '🎙️',
        items: [
          { id: 'p1s2i1', text: 'Design stakeholder interview guide with open-ended discovery questions' },
          { id: 'p1s2i2', text: 'Schedule and confirm individual interviews with each stakeholder' },
          { id: 'p1s2i3', text: 'Conduct all stakeholder interviews and record key insights' },
          { id: 'p1s2i4', text: 'Synthesize interview findings into a consolidated insights report' },
        ],
      },
      {
        id: 'p1s3',
        name: 'MoSCoW Prioritization',
        icon: '🎯',
        items: [
          { id: 'p1s3i1', text: 'Compile exhaustive list of all identified features and requirements' },
          { id: 'p1s3i2', text: 'Facilitate collaborative MoSCoW prioritization workshop with stakeholders' },
          { id: 'p1s3i3', text: 'Categorize all features into Must-have, Should, Could, and Won\'t-have' },
          { id: 'p1s3i4', text: 'Obtain formal stakeholder sign-off on the final prioritized requirements list' },
        ],
      },
      {
        id: 'p1s4',
        name: 'PM Questionnaire',
        icon: '📝',
        items: [
          { id: 'p1s4i1', text: 'Q1 — What is the primary business goal of this SCM system?' },
          { id: 'p1s4i2', text: 'Q2 — Who are the end users and what are their technical skill levels?' },
          { id: 'p1s4i3', text: 'Q3 — What legacy systems or tools are currently in use?' },
          { id: 'p1s4i4', text: 'Q4 — What are the top pain points with the current SCM process?' },
          { id: 'p1s4i5', text: 'Q5 — What are the top 3 must-have features required for launch?' },
          { id: 'p1s4i6', text: 'Q6 — What is the expected number of concurrent users?' },
          { id: 'p1s4i7', text: 'Q7 — What are the key performance indicators (KPIs) for this project?' },
          { id: 'p1s4i8', text: 'Q8 — What is the project timeline with major milestones?' },
          { id: 'p1s4i9', text: 'Q9 — What is the budget allocated specifically for UX work?' },
          { id: 'p1s4i10', text: 'Q10 — Are there existing brand guidelines or a design system to follow?' },
          { id: 'p1s4i11', text: 'Q11 — What devices and platforms must the solution support?' },
          { id: 'p1s4i12', text: 'Q12 — Are there regulatory or compliance requirements (GDPR, ADA, SOX)?' },
          { id: 'p1s4i13', text: 'Q13 — What third-party system integrations are required (ERP, WMS, TMS)?' },
          { id: 'p1s4i14', text: 'Q14 — What is the design approval and stakeholder sign-off process?' },
          { id: 'p1s4i15', text: 'Q15 — Who is the primary client-side point of contact?' },
          { id: 'p1s4i16', text: 'Q16 — What does project success look like upon completion?' },
        ],
      },
    ],
  },

  {
    id: 'phase2',
    number: 2,
    name: 'UX Research',
    shortName: 'Research',
    color: 'cyan',
    icon: '🔍',
    description: 'Understand users deeply through research, personas, journeys, and stories',
    sections: [
      {
        id: 'p2s1',
        name: 'Research Planning',
        icon: '🗺️',
        items: [
          { id: 'p2s1i1', text: 'Define clear research objectives and primary research questions' },
          { id: 'p2s1i2', text: 'Select appropriate research methods (interviews, surveys, contextual inquiry)' },
          { id: 'p2s1i3', text: 'Recruit research participants matching target user profiles and roles' },
          { id: 'p2s1i4', text: 'Prepare all research materials, discussion guides, and consent forms' },
        ],
      },
      {
        id: 'p2s2',
        name: 'Persona Development',
        icon: '👥',
        items: [
          { id: 'p2s2i1', text: 'Analyze research data and transcripts to surface behavioral patterns' },
          { id: 'p2s2i2', text: 'Identify and define distinct user archetypes from research data' },
          { id: 'p2s2i3', text: 'Create detailed persona documents with goals, tasks, and pain points' },
          { id: 'p2s2i4', text: 'Validate personas with stakeholders and refine based on feedback' },
        ],
      },
      {
        id: 'p2s3',
        name: 'Journey Mapping',
        icon: '🛤️',
        items: [
          { id: 'p2s3i1', text: 'Define key user scenarios and the primary tasks for each persona' },
          { id: 'p2s3i2', text: 'Map current-state user journeys including all touchpoints and channels' },
          { id: 'p2s3i3', text: 'Identify all pain points, friction areas, and opportunity moments' },
          { id: 'p2s3i4', text: 'Create future-state journey maps showing the improved experience' },
        ],
      },
      {
        id: 'p2s4',
        name: 'User Stories',
        icon: '📖',
        items: [
          { id: 'p2s4i1', text: 'Write comprehensive user stories for all identified personas and scenarios' },
          { id: 'p2s4i2', text: 'Define clear, testable acceptance criteria for each user story' },
          { id: 'p2s4i3', text: 'Prioritize user story backlog with the product and development teams' },
          { id: 'p2s4i4', text: 'Review and refine user stories with stakeholders to achieve sign-off' },
        ],
      },
    ],
  },

  {
    id: 'phase3',
    number: 3,
    name: 'UX Design',
    shortName: 'Design',
    color: 'violet',
    icon: '✏️',
    description: 'Translate insights into flows, architecture, wireframes, and prototypes',
    sections: [
      {
        id: 'p3s1',
        name: 'User Flows',
        icon: '🔄',
        items: [
          { id: 'p3s1i1', text: 'Map all primary user task flows from entry point to completion' },
          { id: 'p3s1i2', text: 'Define error states, empty states, loading states, and edge cases' },
          { id: 'p3s1i3', text: 'Review all user flows with the development team for technical feasibility' },
          { id: 'p3s1i4', text: 'Finalize and document all user flows in a shared design repository' },
        ],
      },
      {
        id: 'p3s2',
        name: 'Information Architecture',
        icon: '🏗️',
        items: [
          { id: 'p3s2i1', text: 'Conduct card sorting exercise with representative end users' },
          { id: 'p3s2i2', text: 'Define the complete navigation structure, hierarchy, and labeling' },
          { id: 'p3s2i3', text: 'Create IA sitemap diagram and comprehensive content inventory' },
          { id: 'p3s2i4', text: 'Validate the IA structure through tree testing or stakeholder review' },
        ],
      },
      {
        id: 'p3s3',
        name: 'Wireframing',
        icon: '📐',
        items: [
          { id: 'p3s3i1', text: 'Sketch low-fidelity wireframes for all key screens and states' },
          { id: 'p3s3i2', text: 'Produce mid-fidelity wireframes in design tool (Figma / Sketch)' },
          { id: 'p3s3i3', text: 'Present wireframes to stakeholders in a structured review session' },
          { id: 'p3s3i4', text: 'Iterate on wireframes based on consolidated stakeholder feedback' },
        ],
      },
      {
        id: 'p3s4',
        name: 'Prototyping',
        icon: '🖥️',
        items: [
          { id: 'p3s4i1', text: 'Build interactive, high-fidelity prototype covering all primary flows' },
          { id: 'p3s4i2', text: 'Apply visual design, realistic content, and representative data' },
          { id: 'p3s4i3', text: 'Link all screens, transitions, and micro-interactions for complete coverage' },
          { id: 'p3s4i4', text: 'Stage and prepare the prototype for usability testing sessions' },
        ],
      },
    ],
  },

  {
    id: 'phase4',
    number: 4,
    name: 'Review & Validation',
    shortName: 'Validation',
    color: 'emerald',
    icon: '✅',
    description: 'Test, refine, and hand off production-ready, accessible designs',
    sections: [
      {
        id: 'p4s1',
        name: 'Usability Testing',
        icon: '🧪',
        items: [
          { id: 'p4s1i1', text: 'Create a detailed usability test plan with tasks, scenarios, and metrics' },
          { id: 'p4s1i2', text: 'Recruit minimum 5 test participants from the target user demographic' },
          { id: 'p4s1i3', text: 'Conduct all moderated usability testing sessions and record findings' },
          { id: 'p4s1i4', text: 'Synthesize test findings and prioritize usability issues by severity' },
        ],
      },
      {
        id: 'p4s2',
        name: 'Design Critique',
        icon: '💬',
        items: [
          { id: 'p4s2i1', text: 'Schedule an internal design critique session with the full design team' },
          { id: 'p4s2i2', text: 'Present complete, high-fidelity designs for structured peer critique' },
          { id: 'p4s2i3', text: 'Document all critique feedback and create a prioritized action items list' },
          { id: 'p4s2i4', text: 'Implement all approved design changes resulting from critique feedback' },
        ],
      },
      {
        id: 'p4s3',
        name: 'Accessibility & QA Review',
        icon: '♿',
        items: [
          { id: 'p4s3i1', text: 'Audit all color contrast ratios and confirm WCAG AA (4.5:1) compliance' },
          { id: 'p4s3i2', text: 'Test and verify full keyboard navigation flows across all screens' },
          { id: 'p4s3i3', text: 'Validate screen reader compatibility and review all ARIA labels' },
          { id: 'p4s3i4', text: 'Complete the QA checklist review in collaboration with the dev team' },
        ],
      },
      {
        id: 'p4s4',
        name: 'Design Handoff',
        icon: '🤝',
        items: [
          { id: 'p4s4i1', text: 'Prepare fully annotated design specs for every screen and component' },
          { id: 'p4s4i2', text: 'Export all production assets in required formats (SVG, PNG @1x/@2x, WebP)' },
          { id: 'p4s4i3', text: 'Document the component library, design tokens, and style guide' },
          { id: 'p4s4i4', text: 'Conduct a formal handoff meeting and Q&A session with the dev team' },
        ],
      },
    ],
  },
]

// ─── Helper: flatten all item IDs ────────────────────────────────────────────
export const getAllItemIds = () =>
  PHASES.flatMap(p => p.sections.flatMap(s => s.items.map(i => i.id)))

// ─── Helper: total items per phase ───────────────────────────────────────────
export const getPhaseItemCount = (phaseIndex) => {
  const phase = PHASES[phaseIndex]
  return phase ? phase.sections.reduce((sum, s) => sum + s.items.length, 0) : 0
}

// ─── Phase color class maps (explicit for Tailwind detection) ─────────────────
export const PHASE_COLORS = {
  indigo: {
    bg600: 'bg-indigo-600',
    bg500: 'bg-indigo-500',
    bg100: 'bg-indigo-100',
    bg50: 'bg-indigo-50',
    text600: 'text-indigo-600',
    text700: 'text-indigo-700',
    text800: 'text-indigo-800',
    border200: 'border-indigo-200',
    border300: 'border-indigo-300',
    ring500: 'ring-indigo-500',
    hex: '#6366F1',
    hexLight: '#EEF2FF',
    hexMid: '#A5B4FC',
  },
  cyan: {
    bg600: 'bg-cyan-600',
    bg500: 'bg-cyan-500',
    bg100: 'bg-cyan-100',
    bg50: 'bg-cyan-50',
    text600: 'text-cyan-600',
    text700: 'text-cyan-700',
    text800: 'text-cyan-800',
    border200: 'border-cyan-200',
    border300: 'border-cyan-300',
    ring500: 'ring-cyan-500',
    hex: '#0891B2',
    hexLight: '#ECFEFF',
    hexMid: '#67E8F9',
  },
  violet: {
    bg600: 'bg-violet-600',
    bg500: 'bg-violet-500',
    bg100: 'bg-violet-100',
    bg50: 'bg-violet-50',
    text600: 'text-violet-600',
    text700: 'text-violet-700',
    text800: 'text-violet-800',
    border200: 'border-violet-200',
    border300: 'border-violet-300',
    ring500: 'ring-violet-500',
    hex: '#7C3AED',
    hexLight: '#F5F3FF',
    hexMid: '#C4B5FD',
  },
  emerald: {
    bg600: 'bg-emerald-600',
    bg500: 'bg-emerald-500',
    bg100: 'bg-emerald-100',
    bg50: 'bg-emerald-50',
    text600: 'text-emerald-600',
    text700: 'text-emerald-700',
    text800: 'text-emerald-800',
    border200: 'border-emerald-200',
    border300: 'border-emerald-300',
    ring500: 'ring-emerald-500',
    hex: '#059669',
    hexLight: '#ECFDF5',
    hexMid: '#6EE7B7',
  },
}
