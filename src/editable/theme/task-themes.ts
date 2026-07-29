import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

/*
  Yelp-style task surfaces.

  Every task (archive + detail) now shares one cohesive premium identity:
  clean white surfaces, the signature Yelp red accent, hairline gray borders
  and a single crisp sans-serif — exactly like Yelp. Per-task copy (kicker /
  note) still varies so each section keeps a little voice, but the visual
  language is unified. Tokens are delivered via CSS variables (`--tk-*`).
*/

export type TaskTheme = {
  /** short flavour word shown as an eyebrow kicker */
  kicker: string
  /** one-line mood note for the page intro */
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const EDITORIAL_DISPLAY = "'Space Grotesk', system-ui, sans-serif"
const EDITORIAL_BODY = "'IBM Plex Mono', 'Courier New', monospace"

// Shared Yelp palette — every task inherits this; only kicker/note differ.
const base = {
  dark: false,
  fontDisplay: EDITORIAL_DISPLAY,
  fontBody: EDITORIAL_BODY,
  bg: '#e9e9e8',
  surface: '#f2f2f0',
  raised: '#dcdcd9',
  text: '#101119',
  muted: '#66676c',
  line: '#bdbdb9',
  accent: '#3026a8',
  accentSoft: '#dedcf8',
  onAccent: '#ffffff',
  glow: 'rgba(48,38,168,0.12)',
  radius: '0rem',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Journal', note: 'Independent perspectives, practical ideas, and stories worth carrying forward.' },
  listing: { ...base, kicker: 'Directory', note: 'A clear index of businesses, places, and useful connections.' },
  classified: { ...base, kicker: 'Exchange', note: 'Current opportunities, offers, and practical calls to action.' },
  image: { ...base, kicker: 'Visual index', note: 'Work, places, objects, and ideas documented through images.' },
  sbm: { ...base, kicker: 'Reference desk', note: 'A considered collection of useful links and outside resources.' },
  pdf: { ...base, kicker: 'Library', note: 'Documents, field notes, guides, and downloadable references.' },
  profile: { ...base, kicker: 'People', note: 'The owners, makers, and independent minds behind the work.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

/** All `--tk-*` tokens + font overrides for a task surface, ready for `style`. */
export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    // Re-point the shared article-body accent vars so post HTML (headings,
    // links) inherits this task's accent instead of the global site accent.
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
